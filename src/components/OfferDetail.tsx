"use client";

import { isOfferAvailable } from "@/lib/offerAvailability";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Cpu, Database, HardDrive, MemoryStick, Network, ShieldCheck, Users, Archive, Video } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { isGameServerPlan, type Dictionary, type OfferPlan } from "@/i18n/dictionaries";
import { asset } from "@/lib/basePath";
import { papiBaseUrl } from "@/lib/currency";
import { orderUrl } from "@/lib/orderLinks";
import { navigationCopy, offerImage, offerLocation, offerPagePath } from "@/lib/siteNavigation";
import { useOptionalCurrency } from "./CurrencyProvider";
import { CurrencyField } from "./LocaleControls";
import StartingPrice from "./home/StartingPrice";
import PaymentMethods from "./PaymentMethods";
import styles from "./OfferDetail.module.css";
import LocationFlags from "./LocationFlags";
import { numericPrice } from "@/lib/prices";
import { promoPrice, usePromoActive } from "@/lib/promo";
import PromoAmount from "@/components/PromoAmount";

type ApiPackage = {
  id: string;
  name: string;
  tagline: string;
  vcpu: string;
  ram_gb: number;
  disk_gb: number;
  backups: number;
  databases: number;
  ports: number;
  players: string;
  antiddos: boolean;
  videoplayer?: boolean;
  in_stock?: boolean;
  sold_out?: boolean;
  price_sale_formatted?: string;
  price_list_formatted?: string;
  discounted?: boolean;
  price_formatted: string;
};

type ApiOffer = {
  slug: string;
  available: boolean;
  name: string;
  summary: string;
  description: string;
  packages: ApiPackage[];
};

type Props = {
  locale: Locale;
  t: Dictionary["offer"];
  plan: OfferPlan;
  others: OfferPlan[];
  children?: ReactNode;
  showHero?: boolean;
};

function isSoldOut(pkg: ApiPackage) {
  return pkg.sold_out === true || pkg.in_stock === false;
}

export default function OfferDetail({ locale, t, plan, others, showHero = true, children }: Props) {
  const bg = asset(offerImage(plan.slug, plan.category));
  const currencyCtx = useOptionalCurrency();
  const currency = currencyCtx?.currency ?? "PLN";
  const [offer, setOffer] = useState<ApiOffer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${papiBaseUrl()}/v1/offers/${plan.slug}?lang=${locale}&currency=${currency}`,
          { cache: "no-store" },
        );
        if (!res.ok) throw new Error(`papi ${res.status}`);
        const data = JSON.parse(await res.text(), (_key, value: unknown) =>
          typeof value === "string" ? value.replace(/\u2014/g, "-") : value,
        ) as { offer: ApiOffer };
        if (!cancelled) setOffer(data.offer);
      } catch {
        if (!cancelled) setOffer(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [plan.slug, locale, currency]);

  const title = plan.slug.startsWith("vps-kvm-") ? "VPS KVM" : offer?.name || plan.name;
  const summary = plan.slug === "discord" ? plan.summary : offer?.summary || plan.summary;
  const description = plan.slug === "discord" || plan.slug.startsWith("vps-kvm-") ? plan.description : offer?.description || plan.description;
  const available = isOfferAvailable(plan.slug, offer?.available ?? currencyCtx?.prices[plan.slug]?.available ?? plan.available ?? true);
  const packages = [...(offer?.packages ?? [])].sort((a, b) => Number(isSoldOut(a)) - Number(isSoldOut(b)));
  const showBackups = packages.some(pkg => pkg.backups > 0);
  const showDatabases = packages.some(pkg => pkg.databases > 0);
  const showPorts = !["webhost", "discord"].includes(plan.slug) && packages.some(pkg => pkg.ports > 0);
  const showPlayers = packages.some(pkg => pkg.players && pkg.players !== "-");
  const formatRam = (ramGB: number) => {
    if (plan.slug === "vps-nat") {
      return ramGB < 1 ? `${Math.round(ramGB * 1024)} MB` : `${ramGB} GB`;
    }
    return `${ramGB} GB`;
  };

  const contactOnly = plan.slug === "dedicated";
  const contactLabel = { pl: "Skontaktuj się", en: "Contact us", ru: "Связаться с нами", uk: "Зв’язатися з нами", fr: "Nous contacter" }[locale];
  const orderHref = (packageId?: string) => (contactOnly ? localePath(locale, "contact") : orderUrl(plan.slug, packageId));
  const promoActive = usePromoActive();
  const stockText = {
    pl: { sold: "Sold out", regular: "Cena regularna" },
    en: { sold: "Sold out", regular: "Regular price" },
    ru: { sold: "Sold out", regular: "Обычная цена" },
    uk: { sold: "Sold out", regular: "Звичайна ціна" },
    fr: { sold: "Épuisé", regular: "Prix normal" },
  }[locale];

  return (
    <section className={styles.section} id="offer">
      {showHero && <div className={styles.hero}>
        <div
          className={`${styles.heroMedia} ${plan.slug === "discord" ? styles.discord : ""}`}
          style={{ backgroundImage: `url(${bg})` }}
          aria-hidden
        />
        <div className={`container ${styles.heroInner}`}>
          <a className={styles.back} href={localePath(locale, plan.slug.startsWith("vps-kvm-") ? "vps" : plan.slug === "vps-nat" ? "nat-vps" : ["dedicated", "torrent-box", "webhost"].includes(plan.slug) ? "hosting" : "game-servers")}>
            <ArrowLeft size={16} aria-hidden="true" />{t.backToOffer}
          </a>
          <div className={styles.titleRow}>
            <h1>{title}</h1>
          </div>
          <p className={styles.summary}>{summary}</p>
          {plan.slug === "discord" && (
            <a className={`btn btnPrimary ${styles.jump}`} href="#discord-plans">
              {navigationCopy[locale].configurations} <ArrowRight size={16} aria-hidden="true" />
            </a>
          )}
          {offerLocation(locale, plan.slug) && <p className={styles.location}><LocationFlags location={plan.slug} locale={locale} />{offerLocation(locale, plan.slug)}</p>}
        </div>
      </div>}

      {children}

      <div className={`container ${styles.catalog}`} id={plan.slug === "discord" ? "discord-plans" : undefined}>
        {(loading || packages.length > 0) && (
          <div className={styles.catalogHead}>
            <h2>{navigationCopy[locale].configurations}</h2>
            <div className={styles.currency}>
              <CurrencyField label={{ en: "Currency", pl: "Waluta", fr: "Devise", ru: "Валюта", uk: "Валюта" }[locale]} />
            </div>
          </div>
        )}
        {loading ? (
          <p className={styles.loading}>{t.loadingOffer}</p>
        ) : packages.length > 0 ? (
          <div className={styles.packageGrid}>
            {packages.map((pkg) => {
              const regularPrice = pkg.price_list_formatted || pkg.price_formatted;
              const onSale = pkg.discounted === true && !!pkg.price_sale_formatted && numericPrice(pkg.price_sale_formatted) < numericPrice(regularPrice);
              const basePrice = (onSale ? pkg.price_sale_formatted : pkg.price_formatted) ?? pkg.price_formatted;
              const price = promoActive ? promoPrice(basePrice) : basePrice;
              const struck = onSale ? regularPrice : promoActive ? basePrice : "";
              const soldOut = isSoldOut(pkg);
              const packageAvailable = available && !soldOut;
              return (
                <article key={pkg.id} className={`${styles.packageCard} ${!packageAvailable ? styles.packageSoldOut : ""}`}>
                  <div className={styles.packageHead}>
                    <h3>{pkg.name}</h3>
                    {soldOut && <span className={styles.soldOutLabel}>{stockText.sold}</span>}
                    <p>{pkg.tagline}</p>
                  </div>
                  <p className={styles.packagePrice}>
                    <strong>{price}</strong>
                    <span>{t.perMonth}</span>
                    {struck && <del aria-label={stockText.regular}>{struck}</del>}
                  </p>
                  <ul className={styles.packageSpecs}>
                    {plan.slug === "torrent-box" && <li>
                      <span><Video />{{ pl: "Odtwarzacz wideo", en: "Video player", ru: "Видеоплеер", uk: "Відеоплеєр", fr: "Lecteur vidéo" }[locale]}</span>
                      <strong>{(pkg.videoplayer ?? ["plus", "pro", "ultra"].includes(pkg.id)) ? "✓" : "-"}</strong>
                    </li>}
                    <li>
                      <span><Cpu />{t.cpu}</span>
                      <strong>{pkg.vcpu}</strong>
                    </li>
                    <li>
                      <span><MemoryStick />{t.ram}</span>
                      <strong>{formatRam(pkg.ram_gb)}</strong>
                    </li>
                    <li>
                      <span><HardDrive />{t.disk}</span>
                      <strong>
                        {pkg.disk_gb} GB{plan.slug.startsWith("vps-kvm-") ? " SSD" : isGameServerPlan(plan) ? " NVMe" : ""}
                      </strong>
                    </li>
                    {showBackups ? (
                      <li>
                        <span><Archive />{t.backups}</span>
                        <strong>{pkg.backups || "-"}</strong>
                      </li>
                    ) : null}
                    {showDatabases ? (
                      <li>
                        <span><Database />{t.databases}</span>
                        <strong>{pkg.databases || "-"}</strong>
                      </li>
                    ) : null}
                    {plan.slug === "vps-kvm-pl" ? (
                      <>
                        <li>
                          <span><Network />{{ pl: "Dedykowany adres IPv4", en: "Dedicated IPv4 address", ru: "Выделенный IPv4-адрес", uk: "Виділена IPv4-адреса", fr: "Adresse IPv4 dédiée" }[locale]}</span>
                          <strong>1</strong>
                        </li>
                        <li>
                          <span><Network />{{ pl: "Wsparcie IPv6", en: "IPv6 support", ru: "Поддержка IPv6", uk: "Підтримка IPv6", fr: "Prise en charge IPv6" }[locale]}</span>
                          <strong><Check size={17} aria-label="✓" /></strong>
                        </li>
                      </>
                    ) : showPorts ? (
                      <li>
                        <span><Network />{plan.slug.startsWith("vps-kvm-") ? "IPv4" : plan.slug === "vps-nat" ? t.publicPorts : t.ports}</span>
                        <strong>{pkg.ports > 0 && plan.slug.startsWith("vps-kvm-") ? "✓" : pkg.ports || "-"}</strong>
                      </li>
                    ) : null}
                    <li>
                      <span><ShieldCheck />{t.antiddos}</span>
                      <strong>{pkg.antiddos ? <Check size={17} aria-label="✓" /> : "-"}</strong>
                    </li>
                    {showPlayers ? (
                      <li>
                        <span><Users />{t.players}</span>
                        <strong>{pkg.players || "-"}</strong>
                      </li>
                    ) : null}
                  </ul>
                  {packageAvailable ? (
                    <a className={`btn btnPrimary ${styles.buy}`} href={orderHref(pkg.id)}>
                      {contactOnly ? contactLabel : t.buyPackage} <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className={`btn btnGhost ${styles.buy}`} aria-disabled="true">
                      {soldOut ? stockText.sold : t.unavailable}
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className={styles.fallback}>
            <p>{description}</p>
            {available && <StartingPrice slugs={[plan.slug]} locale={locale} from={t.from} period={t.perMonth} className={styles.packagePrice} />}
            {available ? (
              <a className="btn btnPrimary" href={orderHref()}>
                {contactOnly ? contactLabel : t.orderNow} <ArrowRight size={16} aria-hidden="true" />
              </a>
            ) : (
              <span className="btn btnGhost" aria-disabled="true">
                {t.unavailable}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="container"><PaymentMethods locale={locale} /></div>

      {others.length > 0 ? (
        <div className={`container ${styles.others}`}>
          <h2>{t.otherOffers}</h2>
          <div className={styles.otherGrid}>
            {others.map((item) => {
              const otherLive = currencyCtx?.prices[item.slug];
              const otherPrice = otherLive?.standard || item.price;
              return (
                <a
                  key={item.slug}
                  className={styles.otherCard}
                  href={localePath(locale, offerPagePath(item.slug))}
                >
                  <span
                    className={styles.otherMedia}
                    style={{
                      backgroundImage: `url(${asset(offerImage(item.slug, item.category))})`,
                    }}
                    aria-hidden
                  />
                  <strong>{item.name}</strong>
                  <span>
                    {t.from} <PromoAmount amount={otherPrice} />
                    {t.perMonth}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}
