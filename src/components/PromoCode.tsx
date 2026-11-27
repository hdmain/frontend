"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { BLACK_WEEKEND_CODE, blackWeekendCopy } from "@/lib/blackWeekend";
import styles from "./BlackWeekend.module.css";

export default function PromoCode({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const t = blackWeekendCopy[locale];

  async function copy() {
    try {
      await navigator.clipboard.writeText(BLACK_WEEKEND_CODE);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className={compact ? `${styles.coupon} ${styles.couponCompact}` : styles.coupon}>
      <span className={compact ? "sr-only" : styles.codeLabel}>{t.codeLabel}</span>
      <div className={styles.codeRow}>
        <code>{BLACK_WEEKEND_CODE}</code>
        <button type="button" onClick={copy} aria-label={t.copy} title={t.copy}>
          {status === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
        </button>
      </div>
      <span className={styles.feedback} role="status">{status === "copied" ? t.copied : status === "failed" ? t.failed : ""}</span>
    </div>
  );
}
