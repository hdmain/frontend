import { ArrowUpRight } from "lucide-react";
import { asset } from "@/lib/basePath";
import { localePath, type Locale } from "@/i18n/config";
import type { SelfHostedApp } from "@/lib/selfHosted";
import styles from "./SelfHosted.module.css";

export function AppMark({ app, size = "md" }: { app: SelfHostedApp; size?: "md" | "lg" }) {
  return (
    <span className={`${styles.mark} ${size === "lg" ? styles.markLg : ""}`} style={{ "--app": app.color } as React.CSSProperties} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG logo */}
      <img src={asset(`/apps/${app.slug}.svg`)} alt="" width={size === "lg" ? 46 : 28} height={size === "lg" ? 46 : 28} loading={size === "lg" ? "eager" : "lazy"} decoding="async" />
    </span>
  );
}

export default function AppGrid({ apps, locale }: { apps: SelfHostedApp[]; locale: Locale }) {
  return (
    <ul className={styles.grid}>
      {apps.map((app) => (
        <li key={app.slug}>
          <a className={styles.tile} href={localePath(locale, `self-hosted/${app.slug}`)} style={{ "--app": app.color } as React.CSSProperties}>
            <AppMark app={app} />
            <span className={styles.tileText}>
              <strong>{app.name}</strong>
              <small>{app.copy[locale].tagline}</small>
            </span>
            <ArrowUpRight size={16} className={styles.tileArrow} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
