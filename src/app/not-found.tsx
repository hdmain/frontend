import { ArrowRight } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./page.module.css";

export default function NotFound() {
  const t = getDictionary("en");
  return (
    <div className={styles.page}>
      <SiteHeader locale="en" t={t.nav} />
      <main>
        <PageIntro title="404 · Page not found" lead="The link may be out of date. Browse our hosting plans or get in touch for help." />
        <div className={`container ${styles.pageActions}`}>
          <a className="btn btnPrimary" href={localePath("en", "hosting")}>Explore plans<ArrowRight size={17} aria-hidden="true" /></a>
          <a className="btn btnGhost" href={localePath("en", "contact")}>{t.nav.contact}</a>
        </div>
      </main>
      <SiteFooter locale="en" t={t.footer} hideHelp />
    </div>
  );
}
