"use client";

import { localePath, type Locale } from "@/i18n/config";
import { BLACK_WEEKEND_NAME, blackWeekendCopy } from "@/lib/blackWeekend";
import PromoCode from "./PromoCode";
import { Button } from "./ui/button";
import { useBlackWeekendActive } from "./useBlackWeekend";
import styles from "./BlackWeekend.module.css";

export default function BlackWeekendPromo({ locale }: { locale: Locale }) {
  const active = useBlackWeekendActive();
  if (!active) return null;

  const t = blackWeekendCopy[locale];

  return (
    <aside className={`${styles.theme} ${styles.footerPromo}`} aria-label={BLACK_WEEKEND_NAME}>
      <div>
        <p className={styles.meta}><span className={styles.name}>{BLACK_WEEKEND_NAME}</span> <span>{t.dates}</span></p>
        <h2>{t.offer}</h2>
        <p className={styles.footerInstruction}>{t.instruction}</p>
      </div>
      <div className={styles.footerActions}>
        <PromoCode locale={locale} />
        <Button render={<a href={localePath(locale, "hosting")} />} nativeButton={false} role="link" size="lg" className={styles.primaryAction}>
          {t.cta}
        </Button>
      </div>
    </aside>
  );
}
