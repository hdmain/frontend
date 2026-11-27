import { Zap } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { BLACK_WEEKEND_NAME, blackWeekendCopy } from "@/lib/blackWeekend";
import PromoCode from "./PromoCode";
import styles from "./SaleBanner.module.css";

export default function SaleBanner({ locale }: { locale: Locale }) {
  const t = blackWeekendCopy[locale];

  return (
    <aside className={styles.banner} aria-label={BLACK_WEEKEND_NAME}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.offer} href={localePath(locale, "hosting")}>
          <span className={styles.badge}><Zap size={15} fill="currentColor" aria-hidden="true" />{BLACK_WEEKEND_NAME}</span>
          <strong>{t.offer}</strong>
        </a>
        <div className={styles.redeem}>
          <span className={styles.dates}>{t.dates}</span>
          <PromoCode locale={locale} compact />
        </div>
      </div>
    </aside>
  );
}
