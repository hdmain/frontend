"use client";

import { useOptionalCurrency } from "./CurrencyProvider";
import type { Locale } from "@/i18n/config";
import { numericPrice } from "@/lib/prices";
import BlackWeekendPrice from "./BlackWeekendPrice";
import { useBlackWeekendActive } from "./useBlackWeekend";
import styles from "./Services.module.css";

type Props = { plans: { slug: string; price: string; available?: boolean }[]; from: string; period: string; locale: Locale };

export default function ServicePrice({ plans, from, period, locale }: Props) {
  const currency = useOptionalCurrency();
  const blackWeekend = useBlackWeekendActive();
  const livePrices = plans.flatMap((plan) => {
    const live = currency?.prices[plan.slug];
    return live?.available && live.standard ? [live.standard] : [];
  });
  const prices = livePrices.length ? livePrices : plans.map((plan) => plan.price);
  const amount = prices.reduce((lowest, price) => numericPrice(price) < numericPrice(lowest) ? price : lowest, prices[0] || "");
  if (!amount) return null;

  const hasAvailableFallback = currency?.currency === "PLN" && plans.some((plan) =>
    plan.price === amount && (currency.prices[plan.slug]?.available ?? plan.available ?? true),
  );
  const saleCurrency = blackWeekend && (livePrices.length > 0 || hasAvailableFallback) ? currency?.currency : undefined;

  return (
    <p className={styles.price} data-service-price={plans.map((plan) => plan.slug).join(",")}>
      <BlackWeekendPrice amount={amount} currency={saleCurrency} locale={locale} from={from} period={period}>
        <span className={styles.priceUnit}>{from}</span><strong>{amount}</strong><span className={styles.priceUnit}>{period}</span>
      </BlackWeekendPrice>
    </p>
  );
}
