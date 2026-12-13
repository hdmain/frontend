"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Locale } from "@/i18n/config";
import offers from "@/i18n/papi-offers.json";
import { useOptionalCurrency } from "./CurrencyProvider";
import PromoAmount from "@/components/PromoAmount";
import styles from "./SelfHosted.module.css";

const copyLabels = {
  en: { copy: "Copy", copied: "Copied" },
  pl: { copy: "Kopiuj", copied: "Skopiowano" },
  ru: { copy: "Копировать", copied: "Скопировано" },
  uk: { copy: "Копіювати", copied: "Скопійовано" },
  fr: { copy: "Copier", copied: "Copié" },
};

export function CodeBlock({ code, locale }: { code: string; locale: Locale }) {
  const [copied, setCopied] = useState(false);
  async function onCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard unavailable */ }
  }
  return (
    <div className={styles.code}>
      <button type="button" className={styles.copy} onClick={onCopy} aria-live="polite">
        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        {copied ? copyLabels[locale].copied : copyLabels[locale].copy}
      </button>
      <pre><code>{code}</code></pre>
    </div>
  );
}

/** Starting price for a plan: live (currency-aware) when loaded, PLN snapshot otherwise. */
export function PlanPrice({ slug, locale, from, period }: { slug: string; locale: Locale; from: string; period: string }) {
  const currency = useOptionalCurrency();
  const live = currency?.prices[slug];
  const snapshot = offers[locale].find((offer) => offer.slug === slug)?.from.standard_formatted;
  const hasLive = !!currency && Object.keys(currency.prices).length > 0;
  const amount = live?.available && live.standard ? live.standard : !hasLive && (!currency || currency.currency === "PLN") ? snapshot : undefined;
  if (!amount) return null;
  return <p className={styles.planPrice}><span>{from}</span><strong><PromoAmount amount={amount} /></strong><span>{period}</span></p>;
}
