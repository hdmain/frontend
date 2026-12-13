"use client";

import type { Locale } from "@/i18n/config";
import offers from "@/i18n/papi-offers.json";
import { isOfferAvailable } from "@/lib/offerAvailability";
import { numericPrice } from "@/lib/prices";
import PromoAmount from "@/components/PromoAmount";
import { useOptionalCurrency } from "../CurrencyProvider";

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
