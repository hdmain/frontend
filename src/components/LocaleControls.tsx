"use client";

import { useRouter } from "next/navigation";
import { Globe2, ChevronDown } from "lucide-react";
import {
  localeNames,
  localePath,
  locales,
  type Locale,
} from "@/i18n/config";
import { currencies, currencyLabels, type Currency } from "@/lib/currency";
import { useCurrency } from "./CurrencyProvider";
import styles from "./LocaleControls.module.css";

type Props = {
  locale: Locale;
  languageLabel: string;
  currencyLabel: string;
  path?: string;
};

export default function LocaleControls({
  locale,
  languageLabel,
  currencyLabel,
  path,
}: Props) {
  const router = useRouter();

  return (
    <div className={styles.row}>
      <label className={styles.field}>
        <span className="sr-only">{languageLabel}</span>
        <Globe2 size={16} aria-hidden="true" />
        <select
          className={styles.select}
          aria-label={languageLabel}
          value={locale}
          onChange={(e) => {
            const next = e.target.value as Locale;
            const href = path ? localePath(next, path) : localePath(next);
            router.push(href);
          }}
        >
          {locales.map((code) => (
            <option key={code} value={code}>
              {localeNames[code]}
            </option>
          ))}
        </select>
        <ChevronDown size={12} aria-hidden="true" />
      </label>

      <CurrencyField label={currencyLabel} />
    </div>
  );
}

export function CurrencyField({ label }: { label: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <label className={styles.field}>
      <span className="sr-only">{label}</span>
      <select
        className={styles.select}
        aria-label={label}
        value={currency}
        onChange={(e) => setCurrency(e.target.value as Currency)}
      >
        {currencies.map((code) => (
          <option key={code} value={code}>
            {currencyLabels[code]}
          </option>
        ))}
      </select>
      <ChevronDown size={12} aria-hidden="true" />
    </label>
  );
}
