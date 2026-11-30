import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Currency } from "@/lib/currency";
import { BLACK_WEEKEND_CODE, BLACK_WEEKEND_DISCOUNT_PERCENT, blackWeekendCopy } from "@/lib/blackWeekend";
import { numericPrice } from "@/lib/prices";
import styles from "./BlackWeekend.module.css";

type Props = {
  amount: string;
  currency?: Currency;
  locale: Locale;
  period: string;
  from?: string;
  children: ReactNode;
};

export default function BlackWeekendPrice({ amount, currency, locale, period, from, children }: Props) {
  if (!currency) return children;

  // Catalogue prices were confirmed unchanged in the 30 days before this campaign.
  const cents = Math.round(numericPrice(amount) * 100);
  const reducedCents = Math.round(cents * (100 - BLACK_WEEKEND_DISCOUNT_PERCENT) / 100);
  if (!Number.isSafeInteger(cents) || reducedCents >= cents || reducedCents < 0) return children;

  const reduced = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(reducedCents / 100);
  const t = blackWeekendCopy[locale];

  return (
    <span className={styles.priceComparison} data-black-weekend-price>
      <span className={styles.reducedPrice}>
        {from && <span>{from}</span>}
        <strong>{reduced}</strong>
        <span>{period}</span>
      </span>
      <span className={styles.priceCode}>{t.withCode} <code>{BLACK_WEEKEND_CODE}</code></span>
      <span className={styles.priorPrice}>{t.priorPrice}: <del>{amount}</del></span>
    </span>
  );
}
