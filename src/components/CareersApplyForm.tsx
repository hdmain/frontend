"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import { isValidEmail } from "@/lib/email";
import { CAREERS_EMAIL, careersCopy } from "@/lib/careers";
import styles from "./Partner.module.css";

/** Static site: the application is handed to the visitor's email app, prefilled. */
export default function CareersApplyForm({ locale }: { locale: Locale }) {
  const t = careersCopy[locale];
  const [status, setStatus] = useState<"idle" | "sent" | "invalid">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    if (!isValidEmail(value("email"))) { setStatus("invalid"); return; }
    const role = t.roles.find((item) => item.id === value("role"))?.title ?? value("role");
    const body = [
      `${t.fields.name}: ${value("name")}`,
      `${t.fields.email}: ${value("email")}`,
      `${t.fields.role}: ${role}`,
      `${t.fields.cv}: ${value("cv")}`,
      "",
      value("about"),
    ].join("\n");
    window.location.href = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`${t.subject}: ${role}`)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <label>{t.fields.name}<input name="name" required autoComplete="name" maxLength={80} /></label>
        <label>{t.fields.email}<input name="email" type="email" required autoComplete="email" maxLength={254} aria-invalid={status === "invalid"} /></label>
      </div>
      <div className={styles.row}>
        <label>{t.fields.role}
          <select name="role" required defaultValue="">
            <option value="" disabled>{t.choose}</option>
            {t.roles.map((role) => <option key={role.id} value={role.id}>{role.title}</option>)}
          </select>
        </label>
        <label>{t.fields.cv}<input name="cv" type="url" maxLength={300} placeholder="https://" /></label>
      </div>
      <label>{t.fields.about}<textarea name="about" rows={6} required maxLength={3000} /></label>
      <label className={styles.consent}>
        <input type="checkbox" name="consent" required />
        <span>{t.consent.split(/(Polityką prywatności|Privacy Policy|Политикой конфиденциальности)/).map((part, index) => index % 2 ? <a key={part} href={localePath(locale, "privacy")}>{part}</a> : part)}</span>
      </label>
      {status === "invalid" && <p className={styles.error} role="alert">{t.invalidEmail}</p>}
      {status === "sent" && <p className={styles.sent} role="status">{t.sent} <a href={`mailto:${CAREERS_EMAIL}`}>{CAREERS_EMAIL}</a>.</p>}
      <button type="submit" className="btn btnPrimary">{t.submit}<Send size={16} aria-hidden="true" /></button>
    </form>
  );
}
