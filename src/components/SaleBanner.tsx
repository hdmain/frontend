import { localePath, type Locale } from "@/i18n/config";
import { BLACK_WEEKEND_NAME, blackWeekendCopy } from "@/lib/blackWeekend";
import PromoCode from "./PromoCode";
import campaign from "./BlackWeekend.module.css";
import styles from "./SaleBanner.module.css";

export default function SaleBanner({ locale }: { locale: Locale }) {
  const t = blackWeekendCopy[locale];

  return (
    <aside className={`${campaign.theme} ${styles.banner}`} aria-label={BLACK_WEEKEND_NAME}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.offer} href={localePath(locale, "hosting")}>
          <span className={`${campaign.name} ${styles.name}`}>{BLACK_WEEKEND_NAME}</span>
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
