import type { CSSProperties } from "react";
import styles from "./HolidayOrnaments.module.css";

type Ornament = { kind: "ball" | "striped" | "drop" | "star"; tone: "red" | "gold" | "wine"; drop: number; size: number; delay: number };

/** Hanging decorations, drop and size in rem; scaled down on small screens via CSS. */
const ornaments: Ornament[] = [
  { kind: "drop", tone: "gold", drop: 2.2, size: 1.7, delay: -1.2 },
  { kind: "ball", tone: "red", drop: 4.6, size: 3.4, delay: 0 },
  { kind: "star", tone: "gold", drop: 1.4, size: 2.3, delay: -2.4 },
  { kind: "striped", tone: "wine", drop: 6.4, size: 2.9, delay: -0.6 },
  { kind: "ball", tone: "gold", drop: 2.8, size: 2.3, delay: -1.8 },
];

const tones = {
  red: ["#ffd2d9", "#e0213f", "#7c0b1f", "#2a0610"],
  gold: ["#fff3d6", "#d9a74c", "#80561c", "#2b1a06"],
  wine: ["#ffd9e6", "#9e1739", "#4d0a1d", "#1c040b"],
} as const;

function Defs() {
  return (
    <svg width="0" height="0" className={styles.defs} aria-hidden="true">
      <defs>
        {Object.entries(tones).map(([name, [hi, base, deep, edge]]) => (
          <radialGradient key={name} id={`hx-${name}`} cx="34%" cy="30%" r="75%">
            <stop offset="0" stopColor={hi} />
            <stop offset=".22" stopColor={base} />
            <stop offset=".7" stopColor={deep} />
            <stop offset="1" stopColor={edge} />
          </radialGradient>
        ))}
        <linearGradient id="hx-cap" x1="0" x2="1">
          <stop offset="0" stopColor="#7a5a2a" />
          <stop offset=".45" stopColor="#f6dfa8" />
          <stop offset="1" stopColor="#8a6631" />
        </linearGradient>
        <linearGradient id="hx-star" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4cf" />
          <stop offset=".5" stopColor="#e8b95a" />
          <stop offset="1" stopColor="#8f6220" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Cap() {
  return (
    <>
      <circle cx="20" cy="3.2" r="2.2" fill="none" stroke="#d9bf86" strokeWidth="1" />
      <rect x="15.5" y="5" width="9" height="5.5" rx="1.2" fill="url(#hx-cap)" />
      <path d="M15.5 7.2h9M15.5 8.8h9" stroke="#5e431c" strokeOpacity=".45" strokeWidth=".5" />
    </>
  );
}

function Shape({ kind, tone }: Pick<Ornament, "kind" | "tone">) {
  const fill = `url(#hx-${tone})`;
  if (kind === "star") {
    return (
      <svg viewBox="0 0 40 44">
        <circle cx="20" cy="3" r="2.2" fill="none" stroke="#d9bf86" strokeWidth="1" />
        <path d="M20 5.5l4.6 10.3 11.2 1.1-8.4 7.5 2.4 11-9.8-5.7-9.8 5.7 2.4-11-8.4-7.5 11.2-1.1z" fill="url(#hx-star)" stroke="#fff2c9" strokeOpacity=".5" strokeWidth=".6" />
        <path d="M20 9.5l2.6 6" stroke="#fff" strokeOpacity=".7" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "drop") {
    return (
      <svg viewBox="0 0 40 70">
        <Cap />
        <path d="M20 10.5c9 9 14 19 14 29a14 14 0 0 1-28 0c0-10 5-20 14-29z" fill={fill} />
        <path d="M20 66v3" stroke="#d9a74c" strokeWidth="1.5" strokeLinecap="round" />
        <ellipse cx="14.5" cy="33" rx="2.6" ry="7" fill="#fff" fillOpacity=".35" transform="rotate(-12 14.5 33)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 52">
      <Cap />
      <circle cx="20" cy="31" r="19" fill={fill} />
      {kind === "striped" && (
        <g fill="none" strokeLinecap="round">
          <path d="M2.6 26c11 4.5 23.8 4.5 34.8 0" stroke="#f1d08f" strokeOpacity=".85" strokeWidth="1.4" />
          <path d="M1.6 34c11.5 4.6 25.3 4.6 36.8 0" stroke="#f1d08f" strokeOpacity=".85" strokeWidth="1.4" />
          <path d="M6 30.2h0M13 31.4h0M20 31.8h0M27 31.4h0M34 30.2h0" stroke="#fff4d6" strokeWidth="2.2" />
        </g>
      )}
      <ellipse cx="13" cy="22.5" rx="5" ry="3.2" fill="#fff" fillOpacity=".38" transform="rotate(-35 13 22.5)" />
      <circle cx="27.5" cy="40" r="1.3" fill="#fff" fillOpacity=".25" />
    </svg>
  );
}

export default function HolidayOrnaments() {
  return (
    <div className={styles.ornaments} aria-hidden="true">
      <Defs />
      {ornaments.map((item, index) => (
        <span
          key={index}
          className={styles.item}
          style={{ "--drop": `${item.drop}rem`, "--size": `${item.size}rem`, "--delay": `${item.delay}s` } as CSSProperties}
        >
          <Shape kind={item.kind} tone={item.tone} />
        </span>
      ))}
    </div>
  );
}
