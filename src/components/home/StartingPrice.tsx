"use client";

import type { Locale } from "@/i18n/config";
import offers from "@/i18n/papi-offers.json";
import { isOfferAvailable } from "@/lib/offerAvailability";
import { numericPrice } from "@/lib/prices";
import PromoAmount from "@/components/PromoAmount";
import { useOptionalCurrency } from "../CurrencyProvider";

const switchLabel = {
  en: "Show catalogue prices in PLN",
  pl: "Pokaż ceny katalogowe w PLN",
  fr: "Afficher les prix du catalogue en PLN",
  ru: "Показать цены каталога в PLN",
  uk: "Показати ціни каталогу в PLN",
};

/** Leave currency changes to the visitor if live conversions are unavailable. */
export function CatalogueCurrency({ locale }: { locale: Locale }) {
  const context = useOptionalCurrency();
  if (!context?.ready || context.currency === "PLN" || Object.keys(context.prices).length) return null;
  return (
    <button type="button" className="btn btnGhost" onClick={() => context.setCurrency("PLN")}>
      {switchLabel[locale]}
    </button>
  );
}

/** Lowest live price among slugs; PLN snapshot until live prices load. */
export default function StartingPrice({ slugs, locale, from, period, className }: { slugs: string[]; locale: Locale; from: string; period: string; className?: string }) {
  const currency = useOptionalCurrency();
  const hasLive = !!currency && Object.keys(currency.prices).length > 0;
  if (!hasLive && currency && currency.currency !== "PLN") return null;
  const prices = hasLive
    ? slugs.flatMap((slug) => { const price = currency.prices[slug]; return price?.available && price.standard ? [price.standard] : []; })
    : offers[locale].filter((offer) => slugs.includes(offer.slug) && isOfferAvailable(offer.slug, offer.available)).map((offer) => offer.from.standard_formatted);
  const amount = prices.reduce((lowest, price) => (!lowest || numericPrice(price) < numericPrice(lowest) ? price : lowest), "");
  if (!amount) return null;
  return <p className={className}><span>{from}</span> <strong><PromoAmount amount={amount} /></strong><span>{period}</span></p>;
}
