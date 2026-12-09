"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { isValidEmail } from "@/lib/email";
import { PARTNER_EMAIL, partnerCopy } from "@/lib/partner";
import styles from "./Partner.module.css";

/** Static site: the application is handed to the visitor's email app, prefilled. */
export default function PartnerApplyForm({ locale }: { locale: Locale }) {
  const t = partnerCopy[locale];
  const [status, setStatus] = useState<"idle" | "sent" | "invalid">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    if (!isValidEmail(value("email"))) { setStatus("invalid"); return; }
    const body = [
      `${t.fields.name}: ${value("name")}`,
      `${t.fields.email}: ${value("email")}`,
      `${t.fields.project}: ${value("project")}`,
      `${t.fields.type}: ${value("type")}`,
      `${t.fields.size}: ${value("size")}`,
      `${t.fields.links}: ${value("links")}`,
      "",
      value("message"),
    ].join("\n");
    window.location.href = `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent(`${t.subject}: ${value("project")}`)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <label>{t.fields.name}<input name="name" required autoComplete="name" maxLength={80} /></label>
        <label>{t.fields.email}<input name="email" type="email" required autoComplete="email" maxLength={254} aria-invalid={status === "invalid"} /></label>
      </div>
      <div className={styles.row}>
        <label>{t.fields.project}<input name="project" required maxLength={100} /></label>
        <label>{t.fields.type}
          <select name="type" defaultValue={t.types[0]}>{t.types.map((type) => <option key={type}>{type}</option>)}</select>
        </label>
      </div>
      <div className={styles.row}>
        <label>{t.fields.size}<input name="size" inputMode="numeric" maxLength={30} /></label>
        <label>{t.fields.links}<input name="links" maxLength={300} /></label>
      </div>
      <label>{t.fields.message}<textarea name="message" rows={5} required maxLength={2000} /></label>
      <label className={styles.consent}>
        <input type="checkbox" name="consent" required />
        <span>{t.consent.split(/(Polityką prywatności|Privacy Policy|Политикой конфиденциальности)/).map((part, index) => index % 2 ? <a key={part} href={localePath(locale, "privacy")}>{part}</a> : part)}</span>
      </label>
      {status === "invalid" && <p className={styles.error} role="alert">{t.invalidEmail}</p>}
      {status === "sent" && <p className={styles.sent} role="status">{t.sent} <a href={`mailto:${PARTNER_EMAIL}`}>{PARTNER_EMAIL}</a>.</p>}
      <button type="submit" className="btn btnPrimary">{t.submit}<Send size={16} aria-hidden="true" /></button>
    </form>
  );
}
