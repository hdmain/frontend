import { notFound } from "next/navigation";
import Script from "next/script";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import SaleBanner from "@/components/SaleBanner";
import Protection from "@/components/Protection";
import { HomeCta, HomeProducts, HomeStart } from "@/components/home/HomeSections";
import SolutionFinder from "@/components/SolutionFinder";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WhyUs from "@/components/WhyUs";
import TechnologyMarquee from "@/components/TechnologyMarquee";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "../page.module.css";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);

  return (
    <div className={styles.page}>
      <SiteHeader locale={locale} t={t.nav} />
      <SaleBanner locale={locale} />
      <main>
        <Hero t={t.hero} locale={locale} />
        <div className={styles.stack}>
          <HomeProducts locale={locale} />
          <SolutionFinder t={t.advisor} locale={locale} />
          <TechnologyMarquee locale={locale} />
          <WhyUs t={t.why} />
          <Protection t={t.protection} />
          <HomeStart locale={locale} />
          <Faq t={t.faq} />
          <HomeCta locale={locale} />
        </div>
      </main>
      <SiteFooter locale={locale} t={t.footer} hideHelp />
      <Script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: t.faq.items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
    </div>
  );
}
