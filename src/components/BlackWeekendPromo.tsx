import { localePath, type Locale } from "@/i18n/config";
import { blackWeekendCopy } from "@/lib/blackWeekend";
import PromoCode from "./PromoCode";
import styles from "./BlackWeekend.module.css";

export default function BlackWeekendPromo({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const t = blackWeekendCopy[locale];
  if (compact) return <aside className={styles.footerPromo} aria-label="Black Weekend">
    <div><div className={styles.cardTop}><span>BLACK WEEKEND</span><span>{t.dates}</span></div>
      <h2>{t.footer}</h2><p><strong>{t.offer}</strong><br />{t.instruction}</p>
    </div>
    <div className={styles.footerActions}><PromoCode locale={locale} /><a href={localePath(locale, "hosting")}>{t.cta}</a></div>
  </aside>;
  return <aside className={styles.card} aria-label={t.offer}>
    <div className={styles.cardTop}><span>BLACK WEEKEND</span><span>{t.dates}</span></div>
    <div className={styles.discount} aria-hidden="true"><strong>25</strong><span>%<small>{t.off}</small></span></div>
    <p className={styles.offer}>{t.offer}</p>
    <div className={styles.redeem}><PromoCode locale={locale} /><p className={styles.instruction}>{t.instruction}</p></div>
  </aside>;
}
