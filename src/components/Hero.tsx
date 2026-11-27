import Image from "next/image";
import { Activity, CalendarDays, ShieldCheck, Zap } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { asset } from "@/lib/basePath";
import { BLACK_WEEKEND_NAME, blackWeekendCopy } from "@/lib/blackWeekend";
import PromoCode from "./PromoCode";
import { Button } from "./ui/button";
import styles from "./Hero.module.css";

type Props = { t: Dictionary["hero"]; locale: Locale };

export default function Hero({ t, locale }: Props) {
  const promo = blackWeekendCopy[locale];
  const icons = [Activity, ShieldCheck, Zap];

  return (
    <section className={styles.hero} id="top">
      <div className={styles.campaign}>
        <div className={styles.scene} aria-hidden="true">
          <div className={styles.photograph}>
            <Image
              src={asset("/media/hero-dc.jpg")}
              alt=""
              fill
              fetchPriority="high"
              loading="eager"
              sizes="(max-width: 850px) 100vw, 78vw"
              className={styles.image}
            />
          </div>
        </div>
        <div className={`container ${styles.stage}`}>
          <div className={styles.identity}>
            <p className={styles.dates}><CalendarDays size={16} aria-hidden="true" />{promo.dates}</p>
            <p className={styles.event} aria-hidden="true">{BLACK_WEEKEND_NAME}</p>
          </div>

          <h1 className={styles.discount}>
            <span className="sr-only">{BLACK_WEEKEND_NAME}. {promo.offer}</span>
            <span className={styles.halo} aria-hidden="true" />
            <span className={styles.figure} aria-hidden="true">
              <span className={styles.amount}>25</span>
              <span className={styles.notation}>
                <span className={styles.percent}>%</span>
                <span className={styles.off}>{promo.off}</span>
              </span>
            </span>
          </h1>

          <div className={styles.details}>
            <p className={styles.scope}>{promo.scope}</p>
            <div className={styles.redeem}>
              <PromoCode locale={locale} />
              <p className={styles.instruction}>{promo.instruction}</p>
            </div>
            <div className={styles.actions}>
              <Button render={<a href="#services" />} nativeButton={false} role="link" size="lg" className={styles.shop}>
                {promo.cta}
              </Button>
              <a className={styles.contact} href={localePath(locale, "contact")}>{t.ctaContact}</a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.benefitBar}>
        <ul className={`container ${styles.positives}`} aria-label={t.positivesLabel}>
          {t.positives.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={item.title}>
                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                <div><strong>{item.title}</strong><span>{item.copy}</span></div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
