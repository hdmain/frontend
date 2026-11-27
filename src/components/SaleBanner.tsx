import { localePath, type Locale } from "@/i18n/config";
import { blackWeekendCopy } from "@/lib/blackWeekend";
import PromoCode from "./PromoCode";
import styles from "./SaleBanner.module.css";

export default function SaleBanner({ locale }: { locale: Locale }) {
  const t = blackWeekendCopy[locale];
  return <aside className={styles.banner} aria-label="Black Weekend">
    <div className={`container ${styles.inner}`}>
      <a className={styles.copy} href={localePath(locale, "hosting")}>
        <span className={styles.badge}>BLACK WEEKEND</span><strong>{t.offer}</strong><span className={styles.dates}>{t.dates}</span>
      </a>
      <PromoCode locale={locale} compact />
    </div>
  </aside>;
}
