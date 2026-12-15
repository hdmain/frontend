import { asset } from "@/lib/basePath";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight, Gamepad2, MessagesSquare, Users } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CareersApplyForm from "@/components/CareersApplyForm";
import { isLocale, localeHref, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { careersCopy } from "@/lib/careers";
import { DISCORD_URL } from "@/lib/partner";
import { alternatesForLocale, canonicalForLocale, ogLocale, SITE_NAME, SITE_URL } from "@/lib/seo";
import pageStyles from "../../page.module.css";
import styles from "@/components/Partner.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = careersCopy[locale];
  return {
    title: `${t.metaTitle} | ${SITE_NAME}`,
    description: t.meta,
    alternates: { canonical: canonicalForLocale(locale, "careers"), languages: alternatesForLocale(locale, "careers") },
    openGraph: { title: t.metaTitle, description: t.meta, url: canonicalForLocale(locale, "careers"), locale: ogLocale(locale), siteName: SITE_NAME, images: [`${SITE_URL}/icon-512.png`] },
  };
}

const whyIcons = [Users, MessagesSquare, Gamepad2];

export default async function CareersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const t = careersCopy[locale];

  return (
    <div className={pageStyles.page}>
      <SiteHeader locale={locale} t={dict.nav} path="careers" />
      <main>
        <section className={styles.hero}>
          <div className={styles.glow} style={{ maskImage: `url("${asset("/icon.svg")}")` }} aria-hidden="true" />
          <div className="container">
            <nav className={styles.crumbs} aria-label="Breadcrumb"><a href={localeHref(locale)}>{t.home}</a><ChevronRight size={13} aria-hidden="true" /><span aria-current="page">{t.nav}</span></nav>
            <h1>{t.titleA} <em>{t.titleB}</em></h1>
            <p className={styles.lead}>{t.lead}</p>
            <div className={styles.actions}>
              <a className="btn btnPrimary" href="#apply">{t.apply}<ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="btn btnGhost" href="#roles">{t.rolesLink}</a>
            </div>
            <ul className={styles.stats}>{t.stats.map((stat) => <li key={stat.v}><strong>{stat.v}</strong><span>{stat.l}</span></li>)}</ul>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <h2 className="sectionTitle">{t.whyTitle}</h2>
            <ul className={styles.cards}>
              {t.why.map((item, index) => { const Icon = whyIcons[index]; return <li key={item.t}><Icon size={22} aria-hidden="true" /><h3>{item.t}</h3><p>{item.d}</p></li>; })}
            </ul>
          </div>
        </section>

        <section className={styles.band} id="roles">
          <div className="container">
            <h2 className="sectionTitle">{t.rolesTitle}</h2>
            <div className={styles.jobs}>
              {t.roles.map((role) => (
                <article key={role.id} className={styles.job}>
                  <div>
                    <h3>{role.title}</h3>
                    <p>{role.desc}</p>
                    <div className={`${styles.split} ${styles.jobDetails}`}>
                      <div><h4>{t.tasksLabel}</h4><ul>{role.tasks.map((task) => <li key={task}>{task}</li>)}</ul></div>
                      <div><h4>{t.needsLabel}</h4><ul>{role.needs.map((need) => <li key={need}>{need}</li>)}</ul></div>
                    </div>
                    <div className={styles.tags}><span>{role.type}</span></div>
                  </div>
                  <a className="btn btnGhost" href="#apply">{t.apply}<ArrowUpRight size={16} aria-hidden="true" /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <h2 className="sectionTitle">{t.stepsTitle}</h2>
            <ol className={`${styles.steps} ${styles.stepsGrid}`}>{t.steps.map((step, index) => <li key={step.t}><span>{index + 1}</span><div><h3>{step.t}</h3><p>{step.d}</p></div></li>)}</ol>
          </div>
        </section>

        <section className={styles.band} id="apply">
          <div className={`container ${styles.apply}`}>
            <div>
              <h2 className="sectionTitle">{t.formTitle}</h2>
              <p>{t.formLead}</p>
              <h3 className={styles.moreTitle}>{t.moreTitle}</h3>
              <p>{t.moreText}</p>
              <div className={styles.actions}>
                <a className="btn btnGhost" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">{t.discord}<ArrowUpRight size={16} aria-hidden="true" /></a>
                <a className="btn btnGhost" href={localePath(locale, "contact")}>{t.contact}</a>
              </div>
            </div>
            <CareersApplyForm locale={locale} />
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} t={dict.footer} />
    </div>
  );
}
