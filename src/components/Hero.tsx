import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Cpu, ShieldCheck, Activity, Snowflake } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { asset } from "@/lib/basePath";
import { navigationCopy } from "@/lib/siteNavigation";
import { Button } from "./ui/button";
import styles from "./Hero.module.css";

type Props = { t: Dictionary["hero"]; locale: Locale };

const holidayGreeting = {
  pl: "Wesołych Świąt od AlfaHost",
  en: "Happy holidays from AlfaHost",
  ru: "С праздниками от AlfaHost",
};

export default function Hero({ t, locale }: Props) {
  const words = t.phrases[0].split(" ");
  const last = words.pop();
  const icons = [Activity, ShieldCheck, Cpu];
  return (
    <section className={styles.hero} id="top">
      <div className={styles.backdrop}>
        <div className={styles.scene} aria-hidden="true">
          <Image src={asset("/media/hero-dc.jpg")} alt="" fill preload sizes="(max-width: 700px) 100vw, 72vw" className={styles.image} />
        </div>
        <div className={styles.snow} aria-hidden="true" />
        <div className={styles.ornaments} aria-hidden="true"><i /><i /><i /></div>
        <div className={styles.garland} aria-hidden="true" style={{ backgroundImage: `url("${asset("/media/holiday-garland.svg")}")` }} />
        <div className={`container ${styles.stage}`}>
          <div className={styles.copy}>
            <p className={styles.greeting}><Snowflake size={17} aria-hidden="true" />{holidayGreeting[locale]}</p>
            <h1 className={styles.headline}>{words.join(" ")} <span>{last}</span></h1>
            <p className={styles.lede}>{t.lede}</p>
            <div className={styles.actions}>
              <Button render={<a href="#services" />} nativeButton={false} role="link" size="lg">
                {t.ctaOffer}<ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button render={<a href={localePath(locale, "contact")} />} nativeButton={false} role="link" size="lg" variant="outline">
                {t.ctaContact}
              </Button>
            </div>
          </div>
          <div className={styles.stageFooter}>
            <a href="#why" className={styles.scroll}>
              <ArrowDown size={15} aria-hidden="true" />{t.positivesLabel}
            </a>
            <a href={localePath(locale, "infrastructure")} className={styles.infrastructure}>
              {navigationCopy[locale].infrastructure}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.benefitBar}>
        <ul className={`container ${styles.positives}`} aria-label={t.positivesLabel}>
          {t.positives.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={item.title}>
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <div><strong>{item.title}</strong><p>{item.copy}</p></div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
