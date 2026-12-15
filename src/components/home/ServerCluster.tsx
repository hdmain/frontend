"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { asset } from "@/lib/basePath";
import styles from "./ServerCluster.module.css";

const actions = {
  pl: ["Wysuń moduł", "Wsuń moduł"],
  en: ["Slide out", "Slide in"],
  fr: ["Sortir le module", "Rentrer le module"],
  uk: ["Висунути модуль", "Засунути модуль"],
  ru: ["Выдвинуть модуль", "Задвинуть модуль"],
};

// The encoder crops the 1500 × 1000 camera frame and packs six tiles per row.
const tile = { width: 400, height: 660, top: 340, columns: 6, frames: 30 };
const slideMs = 630;
const trays = [
  { id: "cpu", label: "CPU", y: 0, height: 180 },
  { id: "ram", label: "RAM", y: 180, height: 176 },
  { id: "nvme", label: "NVMe", y: 356, height: 304 },
] as const;

// Projected positions of the switch and drive lights in the fixed camera view.
const lamps = [
  [27.26, 14.61], [28.03, 26.34], [28.29, 33.56], [28.9, 50.9], [29.14, 57.57],
  [47.3, 24.96], [47.7, 35.13], [47.75, 48.84], [47.81, 66.19],
  [70.66, 13.78], [70.59, 21.65], [70.35, 28.81], [70.01, 39.23], [69.78, 45.99], [69.45, 55.84],
];

function Tray({ tray, atlas, locale }: {
  tray: typeof trays[number];
  atlas: HTMLImageElement;
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);
  const surface = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  const action = `${actions[locale][open ? 1 : 0]} ${tray.label}`;

  useEffect(() => {
    const context = surface.current?.getContext("2d");
    const start = frame.current;
    const end = open ? tile.frames : 0;
    if (!context || start === end) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const began = performance.now();
    let request = 0;

    // The Blender keyframes already include acceleration and braking.
    // Reversing mid-slide starts from the frame currently on screen.
    const draw = (now: number) => {
      const elapsed = Math.max(0, now - began);
      const distance = Math.min(Math.abs(end - start), Math.round(elapsed * tile.frames / slideMs));
      const next = motion.matches ? end : start + Math.sign(end - start) * distance;
      if (next !== frame.current) {
        frame.current = next;
        if (next === 0) {
          context.clearRect(0, 0, tile.width, tray.height);
        } else {
          const index = next - 1;
          const x = (index % tile.columns) * tile.width;
          const y = Math.floor(index / tile.columns) * tile.height + tray.y;
          context.drawImage(atlas, x, y, tile.width, tray.height, 0, 0, tile.width, tray.height);
        }
      }
      if (next !== end) request = requestAnimationFrame(draw);
    };
    draw(began);
    return () => cancelAnimationFrame(request);
  }, [open, atlas, tray]);

  return (
    <div className={styles[tray.id]}>
      <canvas
        aria-hidden="true"
        className={styles.slice}
        ref={surface}
        width={tile.width}
        height={tray.height}
        style={{ top: `${(tile.top + tray.y) / 10}%`, height: `${tray.height / 10}%` }}
      />
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-label={action}
        title={action}
        onClick={() => setOpen(value => !value)}
        onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}
      >
        <span className={styles.handle}>
          {tray.label}
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>
    </div>
  );
}

export default function ServerCluster({ locale }: { locale: Locale }) {
  const [atlas, setAtlas] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    let active = true;
    const frames = new window.Image();
    frames.fetchPriority = "low";
    frames.src = asset("/media/rack-trays.avif");
    // Keep the still and omit the controls if the frames cannot be decoded.
    frames.decode().then(() => {
      if (active) setAtlas(frames);
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  return (
    <div className={styles.scene}>
      <div className={styles.studio} aria-hidden="true">
        <Image src={asset("/media/racks.webp")} fill preload alt="" draggable={false} />
        {lamps.map(([x, y], i) => (
          <span
            key={x}
            className={styles.lamp}
            style={{
              left: `${x}%`, top: `${y}%`,
              animationDelay: `${-i * 1.73}s`,
              animationDuration: `${3.8 + (i % 5) * 0.63}s`,
            }}
          />
        ))}
      </div>
      {atlas && trays.map(tray => (
        <Tray key={tray.id} tray={tray} atlas={atlas} locale={locale} />
      ))}
    </div>
  );
}
