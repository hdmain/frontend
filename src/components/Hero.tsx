"use client";

import Image from "next/image";
import { Activity, ShieldCheck, Zap } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { asset } from "@/lib/basePath";
import { BLACK_WEEKEND_NAME, blackWeekendCopy } from "@/lib/blackWeekend";
import BlackWeekendCountdown from "./BlackWeekendCountdown";
import PromoCode from "./PromoCode";
import { Button } from "./ui/button";
import { useBlackWeekendActive } from "./useBlackWeekend";
import campaign from "./BlackWeekend.module.css";
import styles from "./Hero.module.css";

type Props = { t: Dictionary["hero"]; locale: Locale };

export default function Hero({ t, locale }: Props) {
  const active = useBlackWeekendActive();
  const promo = blackWeekendCopy[locale];
  const icons = [Activity, ShieldCheck, Zap];

  return (
    <section className={styles.hero} id="top">
      <div className={`${campaign.theme} ${styles.campaign}`}>
        <div className={`container ${styles.stage}`}>
          <div className={styles.copy}>
            {active && (
              <p className={`${campaign.meta} ${styles.meta}`}>
                <span className={campaign.name}>{BLACK_WEEKEND_NAME}</span>
                <span>{promo.dates}</span>
              </p>
            )}
            <h1 className={active ? styles.headline : styles.serviceHeadline}>
              {active ? promo.headline : t.phrases[0]}
              {active && <span className={styles.scope}>{promo.scope}</span>}
            </h1>
            {!active && <p className={styles.scope}>{t.lede}</p>}
            <div className={styles.offerControls}>
              {active && <BlackWeekendCountdown locale={locale} className={styles.countdown} />}
              <div className={styles.actions}>
                <Button render={<a href="#services" />} nativeButton={false} role="link" size="lg" className={`${campaign.primaryAction} ${styles.cta}`}>
                  {active ? promo.cta : t.ctaOffer}
                </Button>
                {active && <PromoCode locale={locale} />}
              </div>
            </div>
            <div className={styles.support}>
              {active && <p>{promo.instruction}</p>}
              <a href={localePath(locale, "contact")}>{t.ctaContact}</a>
            </div>
          </div>
          <div className={styles.frame}>
            <div className={styles.photograph}>
              <Image
                src={asset("/media/hero-dc.jpg")}
                alt=""
                fill
                fetchPriority="high"
                loading="eager"
                sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 820px) calc(100vw - 64px), (max-width: 1240px) 51vw, 608px"
                className={styles.image}
              />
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
