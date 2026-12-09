import { ArrowUpRight } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { selfHostedApps, selfHostedCopy } from "@/lib/selfHosted";
import AppGrid from "./AppGrid";
import styles from "./SelfHosted.module.css";

export default function SelfHostedShowcase({ locale }: { locale: Locale }) {
  const c = selfHostedCopy[locale];
  return (
    <section className={styles.home} id="apps">
      <div className="container">
        <header className={styles.homeHead}>
          <div><h2 className="sectionTitle">{c.homeTitle}</h2><p className="sectionLead">{c.homeLead}</p></div>
          <a className="btn btnGhost" href={localePath(locale, "self-hosted")}>{c.seeAll}<ArrowUpRight size={16} aria-hidden="true" /></a>
        </header>
        <AppGrid apps={selfHostedApps} locale={locale} compact />
      </div>
    </section>
  );
}
