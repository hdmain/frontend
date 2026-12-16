import Image from "next/image";
import { ArrowRight, ArrowUpRight, BookOpen, Headset, MessageCircle } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, isGameServerPlan } from "@/i18n/dictionaries";
import { asset } from "@/lib/basePath";
import { homeCopy } from "@/lib/homeCopy";
import { legalEntity } from "@/lib/legal";
import PaymentMethods from "../PaymentMethods";
import StartingPrice, { CatalogueCurrency } from "./StartingPrice";
import "@fontsource/syne/700.css";
import styles from "./Home.module.css";

const DISCORD_URL = "https://dc.alfahost.eu";

/** Service comparison with live starting prices. */
export function HomeProducts({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const { offer, advisor } = getDictionary(locale);
  const gameSlugs = offer.plans.filter(isGameServerPlan).map((plan) => plan.slug);
  const products = [
    { ...c.products.games, image: "/media/game-servers-hero.webp", layout: styles.games, href: "game-servers", slugs: gameSlugs },
    { ...c.products.kvm, image: "/offers/vps.jpg", layout: styles.vps, href: "vps", slugs: ["vps-kvm-pl", "vps-kvm-de", "vps-kvm-nl"] },
    { ...c.products.nat, image: "/offers/vps-nat.jpg", layout: styles.vps, href: "nat-vps", slugs: ["vps-nat"] },
    { ...c.products.dedicated, image: "/offers/dedicated.jpg", layout: styles.compact, href: "offer/dedicated", slugs: ["dedicated"] },
    { ...c.products.webhost, image: "/offers/webhost.webp", layout: styles.compact, href: "offer/webhost", slugs: ["webhost"] },
    { ...c.products.discord, image: "/offers/discord.webp", layout: `${styles.compact} ${styles.discord}`, href: "offer/discord", slugs: ["discord"] },
    { ...c.products.torrent, image: "/offers/torrent-box.webp", layout: styles.compact, href: "offer/torrent-box", slugs: ["torrent-box"] },
  ];

  return (
    <section className={`${styles.section} ${styles.productsSection}`} id="services">
      <div className="container">
        <header className={styles.productsHead}>
          <div>
            <p className="overline">{c.productsKicker}</p>
            <h2>{c.productsTitle}</h2>
          </div>
          <p>{c.productsLead}</p>
        </header>
        <CatalogueCurrency locale={locale} />
        <div className={styles.products}>
          {products.map((product) => (
            <a key={product.href} href={localePath(locale, product.href)} className={`${styles.product} ${product.layout}`} data-motion-reveal>
              <Image src={asset(product.image)} alt="" fill className={styles.productImage} />
              <p className={styles.hw}>{product.hw}</p>
              <h3>{product.t}</h3>
              <p className={styles.productDesc}>{product.d}</p>
              <div className={styles.productFoot}>
                <StartingPrice slugs={product.slugs} locale={locale} from={c.from} period={c.perMonth} className={styles.price} />
                <span className={styles.see}>{c.see}<ArrowUpRight size={16} aria-hidden="true" /></span>
              </div>
            </a>
          ))}
        </div>
        <div className={styles.productsMeta}>
          <div>
            <StartingPrice slugs={offer.plans.map(plan => plan.slug)} locale={locale} from={c.from} period={c.perMonth} className={styles.price} />
            <PaymentMethods locale={locale} compact />
          </div>
          <div>
            <a href={localePath(locale, "hosting")}>{c.ctaOrder}<ArrowRight size={16} aria-hidden="true" /></a>
            <a href="#solution-finder">{advisor.eyebrow}<ArrowRight size={16} aria-hidden="true" /></a>
          </div>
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
          <p className="overline">{c.stepsKicker}</p>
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
        <div className={styles.rack} aria-hidden="true" />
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
