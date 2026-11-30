"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { isGameServerPlan, type Dictionary } from "@/i18n/dictionaries";
import { asset } from "@/lib/basePath";
import {
  compareGameCatalogPlans,
  fullCatalogFilters,
  gameCatalogFilters,
  matchesGameCatalogFilter,
  type CatalogFilter,
} from "@/lib/gameCatalog";
import { offerImage, offerPagePath } from "@/lib/siteNavigation";
import BlackWeekendPrice from "./BlackWeekendPrice";
import { useOptionalCurrency } from "./CurrencyProvider";
import { useBlackWeekendActive } from "./useBlackWeekend";
import SpotlightCard from "./effects/SpotlightCard";
import { Icons } from "./Icons";
import styles from "./Offer.module.css";
import LocationFlags from "./LocationFlags";

type Props = {
  locale: Locale;
  headingLevel?: "h1" | "h2";
  t: Dictionary["offer"];
  /** Full product catalogue (games + VPS + apps + dedicated). */
  fullCatalog?: boolean;
};

export default function Offer({ locale, t, headingLevel: Heading = "h2", fullCatalog = false }: Props) {
  const currency = useOptionalCurrency();
  const blackWeekend = useBlackWeekendActive();
  const [query, setQuery] = useState("");
  const isGameCatalogue = !fullCatalog && t.plans.length > 12 && t.plans.every(isGameServerPlan);
  const showCatalogTools = fullCatalog || isGameCatalogue;
  const filters = fullCatalog ? fullCatalogFilters : gameCatalogFilters;
  const [filter, setFilter] = useState<CatalogFilter>(fullCatalog ? "all" : "popular");
  const plans = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase(locale);
    const filtered = t.plans.filter((plan) => {
      if (showCatalogTools && !matchesGameCatalogFilter(plan.slug, filter)) return false;
      if (!needle) return true;
      return plan.name.toLocaleLowerCase(locale).includes(needle);
    });
    if (!showCatalogTools) return filtered;
    return [...filtered].sort((a, b) => compareGameCatalogPlans(a, b, locale));
  }, [filter, locale, query, showCatalogTools, t.plans]);
  const resultTemplate = fullCatalog ? t.catalog.productResults : t.catalog.results;
  const resultText = resultTemplate
    .replace("{shown}", String(plans.length))
    .replace("{total}", String(t.plans.length));

  return (
    <section className={styles.section} id="offer">
      <div className="container">
        <header className={styles.head}>
          <Heading className="sectionTitle">{t.title}</Heading>
          <p className="sectionLead">{t.lead}</p>
        </header>

        {showCatalogTools && (
          <div className={styles.catalogTools}>
            <div className={styles.catalogControls}>
              <label className={styles.search}>
                <span className="sr-only">
                  {fullCatalog ? t.catalog.productSearchLabel : t.catalog.searchLabel}
                </span>
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={fullCatalog ? t.catalog.productSearchPlaceholder : t.catalog.searchPlaceholder}
                />
              </label>
              <div className={styles.filters} role="group" aria-label={t.catalog.filtersLabel}>
                {filters.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={filter === key ? styles.filterActive : styles.filter}
                    aria-pressed={filter === key}
                    onClick={() => setFilter(key)}
                  >
                    {t.catalog.filters[key]}
                  </button>
                ))}
              </div>
            </div>
            <p className={styles.results} aria-live="polite">{resultText}</p>
          </div>
        )}

        <ul className={styles.grid}>
          {plans.map((plan) => {
            const href = localePath(locale, offerPagePath(plan.slug));
            const live = currency?.prices[plan.slug];
            const available = live?.available ?? plan.available ?? true;
            const amount = live?.standard || plan.price;
            const saleCurrency = blackWeekend && available && (live?.standard || currency?.currency === "PLN")
              ? currency?.currency
              : undefined;
            return (
              <li key={plan.slug}>
                <SpotlightCard
                  href={href}
                  className={`${styles.card} ${!available ? styles.cardOff : ""}`}
                >
                  <span
                    className={styles.media}
                    style={{
                      backgroundImage: `url(${asset(offerImage(plan.slug, plan.category))})`,
                    }}
                    aria-hidden
                  />
                  <span className={styles.body}>
                    <span className={styles.top}>
                      <strong><LocationFlags location={plan.slug} locale={locale} /> {plan.name}</strong>
                      <span className={available ? styles.on : styles.off}>
                        {available ? t.available : t.unavailable}
                      </span>
                    </span>
                    <span className={styles.summary}>{plan.summary}</span>
                    <span className={styles.meta}>
                      <span>
                        {t.ram} · {plan.ram}
                      </span>
                      <span>
                        {t.disk} · {plan.disk}
                      </span>
                    </span>
                    <span className={styles.foot}>
                      <BlackWeekendPrice amount={amount} currency={saleCurrency} locale={locale} from={t.from} period={t.perMonth}>
                        <span className={styles.price}>
                          <span className={styles.from}>{t.from}</span>
                          <span className={styles.amount}>{amount}</span>
                          <span className={styles.period}>{t.perMonth}</span>
                        </span>
                      </BlackWeekendPrice>
                      <span className={styles.cta}>
                        {available ? t.goToOffer : t.unavailable} {Icons.arrow}
                      </span>
                    </span>
                  </span>
                </SpotlightCard>
              </li>
            );
          })}
        </ul>
        {showCatalogTools && !plans.length && <p className={styles.empty}>{t.catalog.noResults}</p>}
      </div>
    </section>
  );
}
