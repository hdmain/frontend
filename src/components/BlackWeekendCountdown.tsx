"use client";

import type { Locale } from "@/i18n/config";
import { blackWeekendCopy } from "@/lib/blackWeekend";
import { useBlackWeekendSeconds } from "./useBlackWeekend";
import styles from "./BlackWeekend.module.css";

export default function BlackWeekendCountdown({ locale, className }: { locale: Locale; className: string }) {
  const remaining = useBlackWeekendSeconds();
  if (remaining === 0) return null;

  const t = blackWeekendCopy[locale];
  const parts = ([
    { unit: "day", value: Math.floor(remaining / 86400) },
    { unit: "hour", value: Math.floor(remaining / 3600) % 24 },
    { unit: "minute", value: Math.floor(remaining / 60) % 60 },
    { unit: "second", value: remaining % 60 },
  ] as const).filter(({ unit, value }) => unit !== "day" || value > 0);
  const accessibleTime = parts.map(({ unit, value }) =>
    new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "long" }).format(value),
  ).join(", ");

  return (
    <div className={`${styles.countdown} ${className}`}>
      <span className={styles.countdownLabel} aria-hidden="true">{t.endsIn}</span>
      <span role="timer" aria-label={`${t.endsIn} ${accessibleTime}`} className={styles.clock}>
        {parts.map(({ unit, value }) => (
          <span key={unit} className={styles.clockPart} aria-hidden="true">
            {String(value).padStart(unit === "day" ? 1 : 2, "0")}{" "}
            <span className={styles.clockUnit}>{t.countdownUnits[unit]}</span>{" "}
          </span>
        ))}
      </span>
    </div>
  );
}
