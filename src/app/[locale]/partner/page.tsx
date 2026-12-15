import { asset } from "@/lib/basePath";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, BadgePercent, Check, ChevronRight, Globe, Megaphone, MessagesSquare, Plus, ShieldCheck, Sparkles } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PartnerApplyForm from "@/components/PartnerApplyForm";
import { isLocale, localeHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { DISCORD_URL, partnerCopy } from "@/lib/partner";
import { alternatesForLocale, canonicalForLocale, ogLocale, SITE_NAME, SITE_URL } from "@/lib/seo";
import pageStyles from "../../page.module.css";
import styles from "@/components/Partner.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = partnerCopy[locale];
  return {
    title: `${t.metaTitle} | ${SITE_NAME}`,
    description: t.meta,
    alternates: { canonical: canonicalForLocale(locale, "partner"), languages: alternatesForLocale(locale, "partner") },
    openGraph: { title: t.metaTitle, description: t.meta, url: canonicalForLocale(locale, "partner"), locale: ogLocale(locale), siteName: SITE_NAME, images: [`${SITE_URL}/icon-512.png`] },
  };
}

const benefitIcons = [Globe, BadgePercent, Sparkles, Megaphone, MessagesSquare, ShieldCheck];

export default async function PartnerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const t = partnerCopy[locale];

  return (
    <div className={pageStyles.page}>
      <SiteHeader locale={locale} t={dict.nav} path="partner" />
      <main>
        <section className={styles.hero}>
          <div className={styles.glow} style={{ maskImage: `url("${asset("/icon.svg")}")` }} aria-hidden="true" />
          <div className="container">
            <nav className={styles.crumbs} aria-label="Breadcrumb"><a href={localeHref(locale)}>{t.home}</a><ChevronRight size={13} aria-hidden="true" /><span aria-current="page">{t.nav}</span></nav>
            <h1>{t.titleA} <em>{t.titleB}</em></h1>
            <p className={styles.lead}>{t.lead}</p>
            <div className={styles.actions}>
              <a className="btn btnPrimary" href="#apply">{t.apply}<ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="btn btnGhost" href="#how">{t.how}</a>
            </div>
            <ul className={styles.stats}>{t.stats.map((stat) => <li key={stat.v}><strong>{stat.v}</strong><span>{stat.l}</span></li>)}</ul>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <h2 className="sectionTitle">{t.benefitsTitle}</h2>
            <p className="sectionLead">{t.benefitsLead}</p>
            <ul className={styles.cards}>
              {t.benefits.map((item, index) => { const Icon = benefitIcons[index]; return <li key={item.t}><Icon size={22} aria-hidden="true" /><h3>{item.t}</h3><p>{item.d}</p></li>; })}
            </ul>
          </div>
        </section>

        <section className={styles.band} id="how">
          <div className={`container ${styles.split}`}>
            <div>
              <h2 className="sectionTitle">{t.whoTitle}</h2>
              <ul className={styles.checks}>{t.who.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
            </div>
            <div>
              <h2 className="sectionTitle">{t.stepsTitle}</h2>
              <ol className={styles.steps}>{t.steps.map((step, index) => <li key={step.t}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{step.t}</h3><p>{step.d}</p></div></li>)}</ol>
            </div>
          </div>
        </section>

        <section className={styles.section} id="partners">
          <div className="container">
            <h2 className="sectionTitle">{t.partnersTitle}</h2>
            <p className="sectionLead">{t.partnersLead}</p>
            <div className={styles.slots}>
              <a className={styles.slot} href="#apply"><Plus size={24} aria-hidden="true" /><strong>{t.partnerSlot}</strong><span>{t.partnerSlotDesc}</span></a>
            </div>
          </div>
        </section>

        <section className={styles.band} id="apply">
          <div className={`container ${styles.apply}`}>
            <div>
              <h2 className="sectionTitle">{t.formTitle}</h2>
              <p>{t.formLead}</p>
              <p>{t.discordAlt} <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">dc.alfahost.eu</a>.</p>
            </div>
            <PartnerApplyForm locale={locale} />
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} t={dict.footer} />
    </div>
  );
}
