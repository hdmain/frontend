"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { PROMO_CODE, PROMO_ENDS } from "@/lib/promo";
import styles from "./PromoBar.module.css";

const copy = {
  pl: { text: "Świąteczna zniżka -15% z kodem", copy: "Kopiuj kod", copied: "Skopiowano", ends: "Kończy się za", d: "d" },
  en: { text: "Christmas sale · 15% off with code", copy: "Copy code", copied: "Copied", ends: "Ends in", d: "d" },
  ru: { text: "Рождественская скидка -15% с кодом", copy: "Копировать код", copied: "Скопировано", ends: "Закончится через", d: "д" },
  uk: { text: "Різдвяна знижка -15% з кодом", copy: "Копіювати код", copied: "Скопійовано", ends: "Закінчиться через", d: "д" },
  fr: { text: "Promo de Noël : -15 % avec le code", copy: "Copier le code", copied: "Copié", ends: "Se termine dans", d: "j" },
} satisfies Record<Locale, Record<string, string>>;

const pad = (n: number) => String(n).padStart(2, "0");

export default function PromoBar({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [copied, setCopied] = useState(false);
  // null until mounted: the page is statically exported, so "now" is only known in the browser.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => { window.clearTimeout(first); window.clearInterval(timer); };
  }, []);

  // Publish the bar's height as --promo-h so the hero can fill exactly one screen below it.
  const measure = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => root.style.setProperty("--promo-h", `${node.offsetHeight}px`));
    observer.observe(node);
    return () => { observer.disconnect(); root.style.setProperty("--promo-h", "0px"); };
  }, []);

  const left = now === null ? null : Math.max(0, PROMO_ENDS - now);
  if (left === 0) return null;

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the code stays visible */
    }
  }

  let countdown = "";
  if (left !== null) {
    const s = Math.floor(left / 1000);
    countdown = `${Math.floor(s / 86400)}${t.d} ${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
  }

  return (
    <div ref={measure} className={styles.bar} role="region" aria-label={`${t.text} ${PROMO_CODE}`}>
      <div className={`container ${styles.inner}`}>
        <Gift size={16} aria-hidden="true" className={styles.icon} />
        <span>{t.text}</span>
        <button type="button" className={styles.code} onClick={copyCode} title={t.copy}>
          <strong>{PROMO_CODE}</strong>
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span className={styles.sr} aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
        <span className={styles.timer} aria-hidden={left === null}>
          {t.ends} <time dateTime={new Date(PROMO_ENDS).toISOString()}>{countdown || " "}</time>
        </span>
      </div>
    </div>
  );
}
