import { Activity, ArrowRight, Headset, Mail, Send } from "lucide-react";
import { localeHref, localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { legalEntity } from "@/lib/legal";
import { Icons } from "./Icons";
import WolfMark from "./WolfMark";
import PaymentMethods from "./PaymentMethods";
import TrustpilotWidget from "./TrustpilotWidget";
import styles from "./SiteFooter.module.css";

const DISCORD_URL = "https://dc.alfahost.eu";
const TELEGRAM_URL = "https://t.me/ALFAHOSTEU";
const STATUS_URL = "https://alfahosteu.instatus.com/";

const copy = {
  pl: {
    helpTitle: "Masz pytanie? Odpisujemy.",
    helpText: "Napisz na support@alfahost.eu, na Discordzie albo przez Telegram. Odpowiada człowiek, nie automat.",
    helpContact: "Kontakt",
    helpDiscord: "Napisz na Discordzie",
    taglineA: "Serwery w UE,",
    taglineB: "ochrona w cenie.",
    support: "Pomoc",
    status: "Status usług",
    dedicated: "Serwery dedykowane",
    webhost: "Webhosting",
    apps: "Aplikacje na VPS",
    partner: "Program partnerski",
    careers: "Kariera",
    brand: "Materiały marki",
    panel: "Panel klienta",
    status2: "Status sieci",
  },
  en: {
    helpTitle: "Need help choosing a plan?",
    helpText: "Talk to our team at support@alfahost.eu, on Discord or via Telegram.",
    helpContact: "Contact",
    helpDiscord: "Message us on Discord",
    taglineA: "EU servers,",
    taglineB: "protection included.",
    support: "Support",
    status: "Service status",
    dedicated: "Dedicated servers",
    webhost: "Web hosting",
    apps: "Apps on VPS",
    partner: "Partner program",
    careers: "Careers",
    brand: "Brand assets",
    panel: "Client panel",
    status2: "Network status",
  },
  ru: {
    helpTitle: "Есть вопрос? Ответим.",
    helpText: "Пишите на support@alfahost.eu, в Discord или Telegram. Отвечает человек, а не скрипт.",
    helpContact: "Контакты",
    helpDiscord: "Написать в Discord",
    taglineA: "Серверы в ЕС,",
    taglineB: "защита включена.",
    support: "Поддержка",
    status: "Статус сервисов",
    dedicated: "Выделенные серверы",
    webhost: "Веб-хостинг",
    apps: "Приложения на VPS",
    partner: "Партнёрская программа",
    careers: "Карьера",
    brand: "Материалы бренда",
    panel: "Панель клиента",
    status2: "Статус сети",
  },
  uk: {
    helpTitle: "Маєте запитання? Відповімо.",
    helpText: "Пишіть на support@alfahost.eu, у Discord або Telegram. Відповідає людина, а не скрипт.",
    helpContact: "Контакти",
    helpDiscord: "Написати в Discord",
    taglineA: "Сервери в ЄС,",
    taglineB: "захист у вартості.",
    support: "Підтримка",
    status: "Статус сервісів",
    dedicated: "Виділені сервери",
    webhost: "Вебхостинг",
    apps: "Застосунки на VPS",
    partner: "Партнерська програма",
    careers: "Кар’єра",
    brand: "Матеріали бренду",
    panel: "Панель клієнта",
    status2: "Статус мережі",
  },
  fr: {
    helpTitle: "Une question ? On vous répond.",
    helpText: "Écrivez à support@alfahost.eu, sur Discord ou via Telegram. Une personne vous répond, pas un script.",
    helpContact: "Contact",
    helpDiscord: "Écrire sur Discord",
    taglineA: "Serveurs dans l’UE,",
    taglineB: "protection incluse.",
    support: "Support",
    status: "État des services",
    dedicated: "Serveurs dédiés",
    webhost: "Hébergement web",
    apps: "Applications sur VPS",
    partner: "Programme partenaire",
    careers: "Carrières",
    brand: "Ressources de marque",
    panel: "Espace client",
    status2: "État du réseau",
  },
} satisfies Record<Locale, Record<string, string>>;

type Props = {
  locale: Locale;
  t: Dictionary["footer"];
  hideHelp?: boolean;
};

export default function SiteFooter({ locale, t, hideHelp }: Props) {
  const c = copy[locale];
  const groups = [
    {
      title: t.products,
      links: [
        { label: t.gameServers, href: localePath(locale, "game-servers") },
        { label: t.vps, href: localePath(locale, "vps") },
        { label: "VPS NAT", href: localePath(locale, "nat-vps") },
        { label: c.dedicated, href: localePath(locale, "offer/dedicated") },
        { label: c.webhost, href: localePath(locale, "offer/webhost") },
        { label: "Torrent Box", href: localePath(locale, "offer/torrent-box") },
        { label: t.antiddos, href: localePath(locale, "ddos-protection") },
        { label: c.apps, href: localePath(locale, "self-hosted") },
      ],
    },
    {
      title: c.support,
      links: [
        { label: t.docs, href: "https://docs.alfahost.eu/" },
        { label: t.faq, href: localePath(locale, "faq") },
        { label: t.contact, href: localePath(locale, "contact") },
        { label: c.panel, href: legalEntity.panel },
        { label: c.status2, href: STATUS_URL, external: true },
        { label: "Looking Glass", href: "https://lg.alfahost.eu/", external: true },
      ],
    },
    {
      title: t.company,
      links: [
        { label: t.why, href: localePath(locale, "infrastructure") },
        { label: c.partner, href: localePath(locale, "partner") },
        { label: c.careers, href: localePath(locale, "careers") },
        { label: c.brand, href: localePath(locale, "brand-assets") },
      ],
    },
    {
      title: t.legal,
      links: [
        { label: t.terms, href: localePath(locale, "terms") },
        { label: t.privacy, href: localePath(locale, "privacy") },
        { label: t.cookies, href: localePath(locale, "cookies") },
      ],
    },
  ];

  return (
    <footer className={styles.footer} id="contact">
      <div className="container">
        {!hideHelp && <div className={styles.help}>
          <div className={styles.helpIcons} aria-hidden="true">
            <Headset />
          </div>
          <div className={styles.helpCopy}>
            <strong>{c.helpTitle}</strong>
            <p>{c.helpText}</p>
          </div>
          <div className={styles.helpActions}>
            <a className="btn btnGhost" href={localePath(locale, "contact")}>{c.helpContact}</a>
            <a className="btn btnPrimary" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">{c.helpDiscord}<ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>}

        <div className={styles.inner}>
          <div className={styles.brandCol}>
            <a href={localeHref(locale)} className={styles.brand}>
              <WolfMark className={styles.mark} />
              <span className={styles.word}>ALFA<span>HOST</span></span>
            </a>
            <p className={styles.tagline}>{c.taglineA}<br /><span>{c.taglineB}</span></p>
            <ul className={styles.social}>
              <li><a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" aria-label="Discord">{Icons.discord}</a></li>
              <li><a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Telegram"><Send size={15} aria-hidden="true" /></a></li>
              <li><a href={`mailto:${legalEntity.email}`} aria-label={legalEntity.email}><Mail size={15} aria-hidden="true" /></a></li>
              <li><a href={STATUS_URL} target="_blank" rel="noopener noreferrer" aria-label={c.status}><Activity size={15} aria-hidden="true" /></a></li>
            </ul>
            <div className={styles.trustbox}>
              <TrustpilotWidget />
            </div>
          </div>

          <nav className={styles.cols} aria-label="Footer">
            {groups.map((group) => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} {...("external" in link ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.payments}>
          <PaymentMethods locale={locale} compact />
        </div>

        <div className={styles.bottom}>
          <div>
            <p>© {new Date().getFullYear()} AlfaHost · {t.rights}</p>
            <p>{legalEntity.name}{legalEntity.nip ? ` · NIP ${legalEntity.nip}` : ""} · {legalEntity.email}</p>
          </div>
          <a href={localePath(locale, "cookies")}>{t.cookies}</a>
        </div>
      </div>
    </footer>
  );
}
