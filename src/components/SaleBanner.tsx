"use client";

import { localePath, type Locale } from "@/i18n/config";
import { BLACK_WEEKEND_NAME, blackWeekendCopy } from "@/lib/blackWeekend";
import PromoCode from "./PromoCode";
import { useBlackWeekendSeconds } from "./useBlackWeekend";
import campaign from "./BlackWeekend.module.css";
import styles from "./SaleBanner.module.css";

const units = ["day", "hour", "minute", "second"] as const;

export default function SaleBanner({ locale }: { locale: Locale }) {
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
    <aside className={`${campaign.theme} ${styles.banner}`} aria-label={BLACK_WEEKEND_NAME} data-sale-banner>
      <div className={`container ${styles.inner}`}>
        <a className={styles.offer} href={localePath(locale, "hosting")}>
          <span className={`${campaign.name} ${styles.name}`}>{BLACK_WEEKEND_NAME}</span>
          <strong>{t.offer}</strong>
        </a>
        <div className={styles.redeem}>
          <div className={styles.timing}>
            <span className={styles.dates}>{t.dates}</span>
            <span className={styles.countdown}>
              <span aria-hidden="true">{t.endsIn}</span>
              <span role="timer" aria-label={`${t.endsIn} ${accessibleTime}`} className={styles.clock}>
                {days}{t.daySuffix} {time}
              </span>
            </span>
          </div>
          <PromoCode locale={locale} compact />
        </div>
      </div>
    </aside>
  );
}
