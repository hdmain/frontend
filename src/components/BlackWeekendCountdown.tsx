"use client";

import type { Locale } from "@/i18n/config";
import { blackWeekendCopy } from "@/lib/blackWeekend";
import { useBlackWeekendSeconds } from "./useBlackWeekend";
import styles from "./BlackWeekend.module.css";

const units = ["day", "hour", "minute", "second"] as const;

export default function BlackWeekendCountdown({ locale, className }: { locale: Locale; className: string }) {
  const remaining = useBlackWeekendSeconds();
  if (remaining === 0) return null;

  const t = blackWeekendCopy[locale];
  const days = Math.floor(remaining / 86400);
  const hours = Math.floor(remaining / 3600) % 24;
  const minutes = Math.floor(remaining / 60) % 60;
  const seconds = remaining % 60;
  const time = [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
  const accessibleTime = [days, hours, minutes, seconds].map((value, index) =>
    new Intl.NumberFormat(locale, { style: "unit", unit: units[index], unitDisplay: "long" }).format(value),
  ).join(", ");

  return (
    <div className={`${styles.countdown} ${className}`}>
      <span className={styles.countdownLabel} aria-hidden="true">{t.endsIn}</span>
      <span role="timer" aria-label={`${t.endsIn} ${accessibleTime}`} className={styles.clock}>
        {days > 0 ? `${days}${t.daySuffix} ${time}` : time}
      </span>
    </div>
  );
}
