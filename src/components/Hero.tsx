import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Cpu, ShieldCheck, Activity, Snowflake } from "lucide-react";
import StartingPrice from "./home/StartingPrice";
import HolidayOrnaments from "./HolidayOrnaments";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { homeCopy } from "@/lib/homeCopy";
import { asset } from "@/lib/basePath";
import { navigationCopy } from "@/lib/siteNavigation";
import { Button } from "./ui/button";
import styles from "./Hero.module.css";

type Props = { t: Dictionary["hero"]; locale: Locale };

const PAYMENT_NOTE = "BLIK · Bitcoin · Litecoin";

const holidayGreeting = {
  pl: "Wesołych Świąt od AlfaHost",
  en: "Happy holidays from AlfaHost",
  ru: "С праздниками от AlfaHost",
  uk: "Зі святами від AlfaHost",
  fr: "Joyeuses fêtes de la part d’AlfaHost",
};

export default function Hero({ t, locale }: Props) {
  const words = t.phrases[0].split(" ");
  const last = words.pop();
  const icons = [Activity, ShieldCheck, Cpu];
  const allSlugs = getDictionary(locale).offer.plans.map((plan) => plan.slug);
  return (
    <section className={styles.hero} id="top">
      <div className={styles.backdrop}>
        <div className={styles.scene} aria-hidden="true">
          <Image src={asset("/media/hero-dc.jpg")} alt="" fill preload sizes="(max-width: 700px) 100vw, 72vw" className={styles.image} />
        </div>
        <div className={styles.snow} aria-hidden="true" />
        <HolidayOrnaments />
        <div className={styles.garland} aria-hidden="true" style={{ backgroundImage: `url("${asset("/media/holiday-garland.svg")}")` }}>
          <i className={styles.lightsA} style={{ backgroundImage: `url("${asset("/media/holiday-lights-a.svg")}")` }} />
          <i className={styles.lightsB} style={{ backgroundImage: `url("${asset("/media/holiday-lights-b.svg")}")` }} />
        </div>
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
            <div className={styles.note}>
              <StartingPrice slugs={allSlugs} locale={locale} from={homeCopy[locale].from} period={homeCopy[locale].perMonth} className={styles.notePrice} />
              <span aria-hidden="true" />
              <p>{PAYMENT_NOTE}</p>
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
                <span className={styles.icon}><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
                <div><strong>{item.title}</strong><p>{item.copy}</p></div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
