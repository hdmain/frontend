"use client";

import { useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import type { Locale } from "@/i18n/config";
import styles from "./PromoBar.module.css";

/** Promo code shown in the bar above the header on every page. */
export const PROMO_CODE = "CHRISTMAS15";

const copy = {
  pl: { text: "Świąteczna zniżka -15% z kodem", copy: "Kopiuj kod", copied: "Skopiowano" },
  en: { text: "Christmas sale: -15% with code", copy: "Copy code", copied: "Copied" },
  ru: { text: "Рождественская скидка -15% с кодом", copy: "Копировать код", copied: "Скопировано" },
  uk: { text: "Різдвяна знижка -15% з кодом", copy: "Копіювати код", copied: "Скопійовано" },
  fr: { text: "Promo de Noël : -15 % avec le code", copy: "Copier le code", copied: "Copié" },
} satisfies Record<Locale, Record<string, string>>;

export default function PromoBar({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the code stays visible */
    }
  }

  return (
    <div className={styles.bar} role="region" aria-label={`${t.text} ${PROMO_CODE}`}>
      <div className={`container ${styles.inner}`}>
        <Gift size={16} aria-hidden="true" className={styles.icon} />
        <span>{t.text}</span>
        <button type="button" className={styles.code} onClick={copyCode} title={t.copy}>
          <strong>{PROMO_CODE}</strong>
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span className={styles.sr} aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
      </div>
    </div>
  );
}
