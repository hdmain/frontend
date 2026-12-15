import Script from "next/script";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import SolutionFinder from "@/components/SolutionFinder";
import SaleBanner from "@/components/SaleBanner";
import Protection from "@/components/Protection";
import { HomeCta, HomeProducts, HomeStart } from "@/components/home/HomeSections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WhyUs from "@/components/WhyUs";
import TechnologyMarquee from "@/components/TechnologyMarquee";
import { localeHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_NAME, alternatesForLocale } from "@/lib/seo";
import styles from "./page.module.css";

export const dynamic = "force-static";

export const metadata = {
  title: `${SITE_NAME} - VPS, Game Servers & Anti-DDoS Hosting`,
  description:
    "Fast VPS and game servers with DDoS protection included on every plan. EU nodes, modern hardware and always-on filtering.",
  alternates: {
    canonical: "/",
    languages: alternatesForLocale("en"),
  },
};

export default function RootPage() {
  const t = getDictionary("en");

  return (
    <div className={styles.page}>
      <SiteHeader locale="en" t={t.nav} />
      <SaleBanner locale="en" />
      <main>
        <Hero t={t.hero} locale="en" />
        <div className={styles.stack}>
          <HomeProducts locale="en" />
          <SolutionFinder t={t.advisor} locale="en" />
          <TechnologyMarquee locale="en" />
          <WhyUs t={t.why} />
          <Protection t={t.protection} />
          <HomeStart locale="en" />
          <Faq t={t.faq} />
          <HomeCta locale="en" />
        </div>
      </main>
      <SiteFooter locale="en" t={t.footer} hideHelp />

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

      <Script
        id="locale-redirect"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(){
            try{
              var prefs=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language];
              for(var i=0;i<prefs.length;i++){
                var p=(prefs[i]||"").toLowerCase().split("-")[0];
                if(p==="pl"){location.replace("${localeHref("pl")}");return;}
                if(p==="ru"){location.replace("${localeHref("ru")}");return;}
                if(p==="uk"){location.replace("${localeHref("uk")}");return;}
                if(p==="fr"){location.replace("${localeHref("fr")}");return;}
                if(p==="en")return; // first preference is English -> stay on / (already English)
              }
            }catch(e){}
          })();`,
        }}
      />
    </div>
  );
}
