"use client";

import { localePath, type Locale } from "@/i18n/config";
import { BLACK_WEEKEND_NAME, blackWeekendCopy } from "@/lib/blackWeekend";
import BlackWeekendCountdown from "./BlackWeekendCountdown";
import PromoCode from "./PromoCode";
import { useBlackWeekendActive } from "./useBlackWeekend";
import campaign from "./BlackWeekend.module.css";
import styles from "./SaleBanner.module.css";

export default function SaleBanner({ locale }: { locale: Locale }) {
  const active = useBlackWeekendActive();
  if (!active) return null;

  const t = blackWeekendCopy[locale];

  return (
    <aside className={`${campaign.theme} ${styles.banner}`} aria-label={BLACK_WEEKEND_NAME} data-sale-banner>
      <div className={`container ${styles.inner}`}>
        <a className={styles.offer} href={localePath(locale, "hosting")}>
          <span className={`${campaign.name} ${styles.name}`}>{BLACK_WEEKEND_NAME}</span>
          <strong>{t.offer}</strong>
        </a>
        <BlackWeekendCountdown locale={locale} className={styles.countdown} />
        <div className={styles.redeem}>
          <span className={styles.dates}>{t.dates}</span>
          <PromoCode locale={locale} compact />
        </div>
      </div>
    </aside>
  );
}
