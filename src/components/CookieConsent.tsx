"use client";

import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Cookie } from "lucide-react";
import { isLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { readConsent, storeConsent } from "@/lib/legal";
import styles from "./CookieConsent.module.css";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

export default function CookieConsent() {
  const [dismissed, setDismissed] = useState(false);
  const hasConsent = useSyncExternalStore(subscribe, () => !!readConsent(), () => true);
  const locale = usePathname().split("/").find(isLocale) ?? "en";
  if (hasConsent || dismissed) return null;

  const t = getDictionary(locale).cookies;

  function accept() {
    storeConsent();
    setDismissed(true);
  }

  return (
    <div className={styles.banner} role="dialog" aria-label={t.title}>
      <div className={styles.inner}>
        <Cookie size={19} aria-hidden="true" />
        <p className={styles.body}>
          {t.body}{" "}
          <a href={localePath(locale, "cookies")}>{t.policyLink}</a>
          {" · "}
          <a href={localePath(locale, "privacy")}>{t.privacyLink}</a>
        </p>
        <button type="button" className={styles.accept} onClick={accept}>
          {t.accept}
        </button>
      </div>
    </div>
  );
}
