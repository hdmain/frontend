import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { ArrowUpRight, Check, Headset, ChevronRight, Cpu, Globe, HardDrive, Lightbulb, MemoryStick, Network, ServerCog, ShieldCheck, TerminalSquare } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AppGrid, { AppMark } from "@/components/AppGrid";
import { CodeBlock, PlanPrice } from "@/components/SelfHostedParts";
import { isLocale, localeHref, localePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import offers from "@/i18n/papi-offers.json";
import { getSelfHostedApp, recommendedPlan, selfHostedApps, selfHostedCopy, type SelfHostedApp } from "@/lib/selfHosted";
import { offerLocation, offerPagePath } from "@/lib/siteNavigation";
import { alternatesForLocale, canonicalForLocale, ogLocale, SITE_NAME, SITE_URL } from "@/lib/seo";
import pageStyles from "../../../page.module.css";
import styles from "@/components/SelfHosted.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => selfHostedApps.map((app) => ({ locale, app: app.slug })));
}

function planInfo(locale: Locale, app: SelfHostedApp) {
  const slug = recommendedPlan(app);
  const plan = offers[locale].find((offer) => offer.slug === slug)!;
  // Snapshot prices are PLN; only quote them in copy where PLN is the default currency.
  const price = locale === "pl" ? plan.from.standard_formatted : "";
  return { slug, plan, price };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; app: string }> }): Promise<Metadata> {
  const { locale, app: slug } = await params;
  const app = getSelfHostedApp(slug);
  if (!isLocale(locale) || !app) return {};
  const c = selfHostedCopy[locale];
  const path = `self-hosted/${app.slug}`;
  const title = c.metaTitle(app.name);
  const description = app.copy[locale].tagline;
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    keywords: [`${app.name} VPS`, `${app.name} hosting`, `${app.name} self-hosted`, `${app.name} docker`, `${app.name} install`],
    alternates: { canonical: canonicalForLocale(locale, path), languages: alternatesForLocale(locale, path) },
    openGraph: { type: "article", title, description, url: canonicalForLocale(locale, path), locale: ogLocale(locale), siteName: SITE_NAME, images: [`${SITE_URL}/icon-512.png`] },
    twitter: { card: "summary", title, description },
  };
}

export default async function SelfHostedAppPage({ params }: { params: Promise<{ locale: string; app: string }> }) {
  const { locale: raw, app: slug } = await params;
  const app = getSelfHostedApp(slug);
  if (!isLocale(raw) || !app) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);
  const c = selfHostedCopy[locale];
  const copy = app.copy[locale];
  const { slug: planSlug, plan, price } = planInfo(locale, app);
  const planHref = localePath(locale, offerPagePath(planSlug));
  const faq = c.faq(app, plan.name, price);
  const related = [
    ...selfHostedApps.filter((item) => item.category === app.category && item.slug !== app.slug),
    ...selfHostedApps.filter((item) => item.category !== app.category),
  ].slice(0, 6);
  const whyIcons = [ServerCog, ShieldCheck, Globe, Network];
  const specs = [
    { icon: Cpu, label: c.cpu, min: `${app.min.cpu}`, rec: `${app.rec.cpu}` },
    { icon: MemoryStick, label: c.ram, min: `${app.min.ram} GB`, rec: `${app.rec.ram} GB` },
    { icon: HardDrive, label: c.disk, min: `${app.min.disk} GB`, rec: `${app.rec.disk} GB` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.home, item: canonicalForLocale(locale) },
          { "@type": "ListItem", position: 2, name: c.indexTitle, item: canonicalForLocale(locale, "self-hosted") },
          { "@type": "ListItem", position: 3, name: c.h1(app.name), item: canonicalForLocale(locale, `self-hosted/${app.slug}`) },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
      },
      {
        "@type": "TechArticle",
        headline: c.installTitle(app.name),
        description: copy.tagline,
        inLanguage: locale,
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        about: { "@type": "SoftwareApplication", name: app.name, url: app.website, applicationCategory: "ServerApplication", operatingSystem: "Linux" },
      },
    ],
  };

  return (
    <div className={pageStyles.page}>
      <SiteHeader locale={locale} t={t.nav} path={`self-hosted/${app.slug}`} />
      <main>
        <section className={styles.hero} style={{ "--app": app.color } as React.CSSProperties}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={`container ${styles.heroInner}`}>
            <div>
              <nav className={styles.crumbs} aria-label="Breadcrumb">
                <a href={localeHref(locale)}>{c.home}</a><ChevronRight size={13} aria-hidden="true" />
                <a href={localePath(locale, "self-hosted")}>{c.indexTitle}</a><ChevronRight size={13} aria-hidden="true" />
                <span aria-current="page">{app.name}</span>
              </nav>
              <div className={styles.heroTitle}>
                <AppMark app={app} size="lg" />
                <h1>{c.h1(app.name)}</h1>
              </div>
              <p className={styles.heroLead}>{copy.tagline}</p>
              <ul className={styles.chips}>
                <li><MemoryStick size={14} aria-hidden="true" />{c.ram} {c.from} {app.min.ram} GB</li>
                <li><TerminalSquare size={14} aria-hidden="true" />{app.stack}</li>
                {app.port > 0 && <li><Network size={14} aria-hidden="true" />{c.port}: {app.port}</li>}
                <li><ShieldCheck size={14} aria-hidden="true" />Anti-DDoS</li>
                <li className={styles.helpChip}><Headset size={14} aria-hidden="true" />{c.helpChip}</li>
              </ul>
              <div className={styles.actions}>
                <a className="btn btnPrimary" href={planHref}>{c.order(app.name)}<ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className="btn btnGhost" href="#install">{c.guide}</a>
              </div>
            </div>
            <aside className={styles.planCard} aria-label={c.recommendedPlan}>
              <p className={styles.planKicker}>{c.recommendedPlan}</p>
              <h2>{plan.name}</h2>
              <p className={styles.planLocation}>{offerLocation(locale, planSlug)}{plan.cpu ? ` · ${plan.cpu}` : ""}</p>
              <PlanPrice slug={planSlug} locale={locale} from={c.from} period={c.perMonth} />
              <dl className={styles.planSpecs}>
                {specs.map((spec) => { const Icon = spec.icon; return <div key={spec.label}><dt><Icon size={15} aria-hidden="true" />{spec.label}</dt><dd>{spec.rec}</dd></div>; })}
              </dl>
              <a className={`btn btnPrimary ${styles.planButton}`} href={planHref}>{c.viewPlan}<ArrowUpRight size={16} aria-hidden="true" /></a>
            </aside>
          </div>
        </section>

        <section className={`container ${styles.about}`}>
          <div>
            <h2 className="sectionTitle">{c.whatIs(app.name)}</h2>
            <p className={styles.prose}>{copy.about}</p>
            <dl className={styles.facts}>
              <div><dt>{c.stack}</dt><dd>{app.stack}</dd></div>
              <div><dt>{c.license}</dt><dd>{app.license}</dd></div>
              <div><dt>{c.website}</dt><dd><a href={app.website} target="_blank" rel="noopener noreferrer">{app.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a></dd></div>
            </dl>
          </div>
          <div className={styles.uses}>
            <h3>{c.usesTitle}</h3>
            <ul>{copy.uses.map((use) => <li key={use}><Check size={16} aria-hidden="true" />{use}</li>)}</ul>
          </div>
        </section>

        <section className={styles.band}>
          <div className="container">
            <h2 className="sectionTitle">{c.reqTitle(app.name)}</h2>
            <p className="sectionLead">{c.reqLead}</p>
            <div className={styles.reqTable} role="table">
              <div role="row" className={styles.reqHead}><span role="columnheader" /><span role="columnheader">{c.min}</span><span role="columnheader">{c.rec}</span></div>
              {specs.map((spec) => { const Icon = spec.icon; return (
                <div role="row" key={spec.label}><span role="rowheader"><Icon size={16} aria-hidden="true" />{spec.label}</span><span role="cell">{spec.min}</span><span role="cell" className={styles.recCell}>{spec.rec}</span></div>
              ); })}
            </div>
          </div>
        </section>

        <section className={`container ${styles.install}`} id="install">
          <h2 className="sectionTitle">{c.installTitle(app.name)}</h2>
          <p className="sectionLead">{c.installLead}</p>
          <ol className={styles.steps}>
            {app.install.map((step, index) => (
              <li key={step.code}>
                <span className={styles.stepNo}>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{step.label[locale]}</h3><CodeBlock code={step.code} locale={locale} /></div>
              </li>
            ))}
          </ol>
          <aside className={styles.help}>
            <Headset size={26} aria-hidden="true" />
            <div><h3>{c.helpTitle(app.name)}</h3><p>{c.helpText(app.name)}</p></div>
            <a className="btn btnPrimary" href={localePath(locale, "contact")}>{c.helpCta}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </aside>
          <aside className={styles.tip}><Lightbulb size={20} aria-hidden="true" /><div><strong>{c.tipTitle}</strong><p>{copy.tip}</p></div></aside>
        </section>

        <section className={styles.band}>
          <div className="container">
            <h2 className="sectionTitle">{c.whyTitle(app.name)}</h2>
            <ul className={styles.why}>
              {c.why.map((item, index) => { const Icon = whyIcons[index]; return <li key={item.t}><Icon size={22} aria-hidden="true" /><h3>{item.t}</h3><p>{item.d}</p></li>; })}
            </ul>
          </div>
        </section>

        <section className={`container ${styles.faq}`}>
          <h2 className="sectionTitle">{c.faqTitle}</h2>
          <div>
            {faq.map((item) => (
              <details key={item.q} className={styles.faqItem}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`container ${styles.related}`}>
          <div className={styles.relatedHead}>
            <h2 className="sectionTitle">{c.relatedTitle}</h2>
            <a className="btn btnGhost" href={localePath(locale, "self-hosted")}>{c.seeAll}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <AppGrid apps={related} locale={locale} />
        </section>
      </main>
      <SiteFooter locale={locale} t={t.footer} />
      <Script id={`app-jsonld-${app.slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
