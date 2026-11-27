import { localePath, type Locale } from "@/i18n/config";
import { BLACK_WEEKEND_NAME, blackWeekendCopy } from "@/lib/blackWeekend";
import PromoCode from "./PromoCode";
import styles from "./BlackWeekend.module.css";

export default function BlackWeekendPromo({ locale }: { locale: Locale }) {
  const t = blackWeekendCopy[locale];

  return (
    <aside className={styles.footerPromo} aria-label={BLACK_WEEKEND_NAME}>
      <div>
        <p className={styles.footerDate}>{BLACK_WEEKEND_NAME} <span>{t.dates}</span></p>
        <h2>{t.offer}</h2>
        <p className={styles.footerInstruction}>{t.instruction}</p>
      </div>
      <div className={styles.footerActions}>
        <PromoCode locale={locale} />
        <a href={localePath(locale, "hosting")}>{t.cta}</a>
      </div>
    </aside>
  );
}
