"use client";

import { isOfferAvailable } from "@/lib/offerAvailability";
import type { Locale } from "@/i18n/config";
import offers from "@/i18n/papi-offers.json";
import { numericPrice } from "@/lib/prices";
import PromoAmount from "@/components/PromoAmount";
import { useOptionalCurrency } from "./CurrencyProvider";
import styles from "./SiteHeader.module.css";

const slugsByPath: Record<string, string[]> = {
  hosting: [],
  "nat-vps": ["vps-nat"],
  vps: ["vps-kvm-pl", "vps-kvm-de", "vps-kvm-nl"],
  "offer/vps-kvm-pl": ["vps-kvm-pl"],
  "offer/vps-kvm-de": ["vps-kvm-de"],
  "offer/vps-kvm-nl": ["vps-kvm-nl"],
  "offer/dedicated": ["dedicated"],
};
const labels = {
  pl: { from: "Od", period: "/mies." },
  en: { from: "From", period: "/mo" },
  ru: { from: "От", period: "/мес." },
  uk: { from: "Від", period: "/міс." },
  fr: { from: "Dès", period: "/mois" },
};

export default function MenuStartingPrice({ path, locale }: { path: string; locale: Locale }) {
  const currency = useOptionalCurrency();
  const slugs = path === "game-servers"
    ? offers[locale].filter((offer) => offer.category === "game" || offer.slug === "discord").map((offer) => offer.slug)
    : path === "hosting"
      ? offers[locale].map((offer) => offer.slug)
      : slugsByPath[path];
  if (!slugs) return null;
  const hasLivePrices = !!currency && Object.keys(currency.prices).length > 0;
  // The snapshot contains PLN prices; don't show these under a different currency.
  if (!hasLivePrices && currency?.currency !== "PLN") return null;
  const prices = hasLivePrices
    ? slugs.flatMap((slug) => {
      const price = currency.prices[slug];
      return price?.available && price.standard ? [price.standard] : [];
    })
    : offers[locale].filter((offer) => slugs.includes(offer.slug) && isOfferAvailable(offer.slug, offer.available)).map((offer) => offer.from.standard_formatted);
  const amount = prices.reduce((lowest, price) => numericPrice(price) < numericPrice(lowest) ? price : lowest, "");
  if (!amount) return null;
  return <small className={styles.menuPrice}>{labels[locale].from} <PromoAmount amount={amount} />{labels[locale].period}</small>;
}
