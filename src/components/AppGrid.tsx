import { ArrowUpRight } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { categoryLabels, type SelfHostedApp } from "@/lib/selfHosted";
import styles from "./SelfHosted.module.css";

export function AppMark({ app, size = "md" }: { app: SelfHostedApp; size?: "md" | "lg" }) {
  return (
    <span className={`${styles.mark} ${size === "lg" ? styles.markLg : ""}`} style={{ "--app": app.color } as React.CSSProperties} aria-hidden="true">
      {app.mark}
    </span>
  );
}

export default function AppGrid({ apps, locale, compact = false }: { apps: SelfHostedApp[]; locale: Locale; compact?: boolean }) {
  return (
    <ul className={`${styles.grid} ${compact ? styles.gridCompact : ""}`}>
      {apps.map((app) => (
        <li key={app.slug}>
          <a className={styles.tile} href={localePath(locale, `self-hosted/${app.slug}`)} style={{ "--app": app.color } as React.CSSProperties}>
            <AppMark app={app} />
            <span className={styles.tileText}>
              <strong>{app.name}</strong>
              <small>{compact ? categoryLabels[app.category][locale] : app.copy[locale].tagline}</small>
            </span>
            <ArrowUpRight size={16} className={styles.tileArrow} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
