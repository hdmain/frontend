import Image from "next/image";
import { ArrowRight, ArrowUpRight, BookOpen, Headset, MessageCircle } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, isGameServerPlan } from "@/i18n/dictionaries";
import { asset } from "@/lib/basePath";
import { homeCopy } from "@/lib/homeCopy";
import { legalEntity } from "@/lib/legal";
import PaymentMethods from "../PaymentMethods";
import StartingPrice from "./StartingPrice";
import styles from "./Home.module.css";

const DISCORD_URL = "https://dc.alfahost.eu";

/** Product bento grid with live starting prices. */
export function HomeProducts({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const gameSlugs = getDictionary(locale).offer.plans.filter(isGameServerPlan).map((plan) => plan.slug);
  const products = [
    { key: "games", ...c.products.games, image: "/media/game-servers-hero.webp", href: "game-servers", slugs: gameSlugs },
    { key: "kvm", ...c.products.kvm, image: "/offers/vps.jpg", href: "vps", slugs: ["vps-kvm-pl", "vps-kvm-de", "vps-kvm-nl"] },
    { key: "nat", ...c.products.nat, image: "/offers/vps-nat.jpg", href: "nat-vps", slugs: ["vps-nat"] },
    { key: "dedicated", ...c.products.dedicated, image: "/offers/dedicated.jpg", href: "offer/dedicated", slugs: ["dedicated"] },
    { key: "discord", ...c.products.discord, image: "/offers/discord.jpg", href: "offer/discord", slugs: ["discord"] },
    { key: "torrent", ...c.products.torrent, image: "/offers/torrent-box.webp", href: "offer/torrent-box", slugs: ["torrent-box"] },
  ];

  return (
    <section className={`${styles.section} ${styles.productsSection}`} id="services">
      <div className="container">
        <header className={styles.productsHead}>
          <div>
            <p className={styles.kicker}>{c.productsKicker}</p>
            <h2>{c.productsTitle}</h2>
          </div>
          <p>{c.productsLead}</p>
        </header>
        <div className={styles.bento}>
          {products.map((product) => (
            <a key={product.key} href={localePath(locale, product.href)} className={`${styles.product} ${styles[product.key]}`}>
              <Image src={asset(product.image)} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" className={styles.productImage} />
              <div className={styles.productBody}>
                <p className={styles.hw}>{product.hw}</p>
                <h3>{product.t}</h3>
                <p className={styles.productDesc}>{product.d}</p>
                <div className={styles.productFoot}>
                  <StartingPrice slugs={product.slugs} locale={locale} from={c.from} period={c.perMonth} className={styles.price} />
                  <span className={styles.see}>{c.see}<ArrowUpRight size={16} aria-hidden="true" /></span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Three steps to a running server, with the support card. */
export function HomeStart({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  return (
    <section className={styles.section}>
      <div className="container">
        <header className={styles.head}>
          <p className={styles.kicker}>{c.stepsKicker}</p>
          <h2 className="sectionTitle">{c.stepsTitle}</h2>
        </header>
        <div className={styles.startGrid}>
          <ol className={styles.steps}>
            {c.steps.map((step, index) => <li key={step.t}><span className={styles.stepNo}>{index + 1}</span><h3>{step.t}</h3><p>{step.d}</p></li>)}
          </ol>
          <aside className={styles.support}>
            <Headset size={28} aria-hidden="true" />
            <h3>{c.supportTitle}</h3>
            <p>{c.supportText}</p>
            <div className={styles.actions}>
              <a className="btn btnPrimary" href={DISCORD_URL} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" />{c.discord}</a>
              <a className="btn btnGhost" href="https://docs.alfahost.eu/"><BookOpen size={16} aria-hidden="true" />{c.docs}</a>
            </div>
            <PaymentMethods locale={locale} compact />
          </aside>
        </div>
      </div>
    </section>
  );
}

/** Closing call to action. */
export function HomeCta({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  return (
    <section className={`container ${styles.cta}`}>
      <div className={styles.ctaInner}>
        <div>
          <h2>{c.ctaTitle}</h2>
          <p>{c.ctaText}</p>
        </div>
        <div className={styles.actions}>
          <a className="btn btnPrimary" href={localePath(locale, "hosting")}>{c.ctaOrder}<ArrowRight size={17} aria-hidden="true" /></a>
          <a className="btn btnGhost" href={legalEntity.panel}>{c.ctaPanel}<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
