import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { ArrowUpRight, ChevronRight, Headset } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AppGrid from "@/components/AppGrid";
import { isLocale, localeHref, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { appCategories, categoryLabels, selfHostedApps, selfHostedCopy } from "@/lib/selfHosted";
import { alternatesForLocale, canonicalForLocale, ogLocale, SITE_NAME, SITE_URL } from "@/lib/seo";
import pageStyles from "../../page.module.css";
import styles from "@/components/SelfHosted.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = selfHostedCopy[locale];
  return {
    title: `${c.indexTitle} | ${SITE_NAME}`,
    description: c.indexMeta,
    alternates: { canonical: canonicalForLocale(locale, "self-hosted"), languages: alternatesForLocale(locale, "self-hosted") },
    openGraph: { title: c.indexTitle, description: c.indexMeta, url: canonicalForLocale(locale, "self-hosted"), locale: ogLocale(locale), siteName: SITE_NAME, images: [`${SITE_URL}/icon-512.png`] },
  };
}

export default async function SelfHostedIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);
  const c = selfHostedCopy[locale];
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: c.indexTitle,
    itemListElement: selfHostedApps.map((app, index) => ({ "@type": "ListItem", position: index + 1, name: c.h1(app.name), url: canonicalForLocale(locale, `self-hosted/${app.slug}`) })),
  };

  return (
    <div className={pageStyles.page}>
      <SiteHeader locale={locale} t={t.nav} path="self-hosted" />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={`container ${styles.indexHero}`}>
            <nav className={styles.crumbs} aria-label="Breadcrumb">
              <a href={localeHref(locale)}>{c.home}</a><ChevronRight size={13} aria-hidden="true" /><span aria-current="page">{c.indexTitle}</span>
            </nav>
            <h1>{c.indexTitle}</h1>
            <p className={styles.heroLead}>{c.indexLead}</p>
            <aside className={`${styles.help} ${styles.helpIndex}`}>
              <Headset size={26} aria-hidden="true" />
              <div><h3>{c.helpChip}</h3><p>{c.indexHelp}</p></div>
              <a className="btn btnPrimary" href={localePath(locale, "contact")}>{c.helpCta}<ArrowUpRight size={16} aria-hidden="true" /></a>
            </aside>
            <ul className={styles.chips}>
              {appCategories.map((category) => <li key={category}><a href={`#${category}`}>{categoryLabels[category][locale]}</a></li>)}
            </ul>
          </div>
        </section>
        <div className={`container ${styles.categories}`}>
          {appCategories.map((category) => (
            <section key={category} id={category} className={styles.category}>
              <h2>{categoryLabels[category][locale]}</h2>
              <AppGrid apps={selfHostedApps.filter((app) => app.category === category)} locale={locale} />
            </section>
          ))}
        </div>
      </main>
      <SiteFooter locale={locale} t={t.footer} />
      <Script id="self-hosted-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
    </div>
  );
}
