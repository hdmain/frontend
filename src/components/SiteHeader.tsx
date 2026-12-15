"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BriefcaseBusiness, ChevronDown, Globe, Gamepad2, Handshake, LayoutGrid, Server, Network, Building2, ShieldCheck, BookOpen, Mail, CircleHelp, FileText, LockKeyhole, Cookie, ArrowUpRight } from "lucide-react";
import { localeHref, localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { legalEntity } from "@/lib/legal";
import { navigationCopy } from "@/lib/siteNavigation";
import { useSyncCurrencyLocale } from "./CurrencyProvider";
import { Icons } from "./Icons";
import LocaleControls from "./LocaleControls";
import ThemeToggle from "./ThemeToggle";
import WolfMark from "./WolfMark";
import MenuStartingPrice from "./MenuStartingPrice";
import PromoBar from "./PromoBar";
import LocationFlags from "./LocationFlags";
import styles from "./SiteHeader.module.css";

type Props = { locale: Locale; t: Dictionary["nav"]; path?: string };

const pick = (locale: Locale, text: Record<Locale, string>) => text[locale];

export default function SiteHeader({ locale, t, path }: Props) {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const n = navigationCopy[locale];
  useSyncCurrencyLocale(locale);

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) { setActiveMenu(null); setOpen(false); }
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (activeMenu) { setActiveMenu(null); trigger.current?.focus(); }
      else if (open) { setOpen(false); burger.current?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [activeMenu, open]);

  const page = (subpath: string) => localePath(locale, subpath);
  const groups = [
    { id: "products", label: n.products, sections: [
      { title: n.products, links: [
        { label: n.games, description: n.gamesDesc, href: page("game-servers"), path: "game-servers", icon: Gamepad2 },
        { label: n.nat, description: n.natDesc, href: page("nat-vps"), path: "nat-vps", icon: Network },
        { label: n.vps, description: n.vpsDesc, href: page("vps"), path: "vps", icon: Server },
        { label: "VPS PL", description: "Intel Xeon · SSD", href: page("offer/vps-kvm-pl"), path: "offer/vps-kvm-pl", icon: Server },
        { label: "VPS DE", description: pick(locale, { pl: "Niemcy · AMD EPYC · SSD", en: "Germany · AMD EPYC · SSD", ru: "Германия · AMD EPYC · SSD", uk: "Німеччина · AMD EPYC · SSD", fr: "Allemagne · AMD EPYC · SSD" }), href: page("offer/vps-kvm-de"), path: "offer/vps-kvm-de", icon: Server },
        { label: "VPS NL", description: pick(locale, { pl: "Holandia · Intel i9 · SSD", en: "The Netherlands · Intel i9 · SSD", ru: "Нидерланды · Intel i9 · SSD", uk: "Нідерланди · Intel i9 · SSD", fr: "Pays-Bas · Intel i9 · SSD" }), href: page("offer/vps-kvm-nl"), path: "offer/vps-kvm-nl", icon: Server },
        { label: pick(locale, { pl: "Serwery dedykowane", en: "Dedicated servers", ru: "Выделенные серверы", uk: "Виділені сервери", fr: "Serveurs dédiés" }), description: "Ryzen / Xeon", href: page("offer/dedicated"), path: "offer/dedicated", icon: Server },
        { label: pick(locale, { pl: "Webhosting", en: "Web hosting", ru: "Веб-хостинг", uk: "Вебхостинг", fr: "Hébergement web" }), description: pick(locale, { pl: "PHP, Node.js, Python · SSL", en: "PHP, Node.js, Python · SSL", ru: "PHP, Node.js, Python · SSL", uk: "PHP, Node.js, Python · SSL", fr: "PHP, Node.js, Python · SSL" }), href: page("offer/webhost"), path: "offer/webhost", icon: Globe },
        { label: pick(locale, { pl: "Aplikacje na VPS", en: "Apps on VPS", ru: "Приложения на VPS", uk: "Застосунки на VPS", fr: "Applications sur VPS" }), description: pick(locale, { pl: "Immich, OpenClaw, n8n i 17 innych", en: "Immich, OpenClaw, n8n and 17 more", ru: "Immich, OpenClaw, n8n и ещё 17", uk: "Immich, OpenClaw, n8n і ще 17", fr: "Immich, OpenClaw, n8n et 17 autres" }), href: page("self-hosted"), path: "self-hosted", icon: LayoutGrid },
      ] },
    ], footer: { label: n.allDesc, href: page("hosting"), path: "hosting" } },
    { id: "about", label: n.about, sections: [
      { title: n.infrastructure, links: [
        { label: n.infrastructure, description: n.infrastructureDesc, href: page("infrastructure"), path: "infrastructure", icon: Building2 },
        { label: t.antiddos, description: n.ddosDesc, href: page("ddos-protection"), path: "ddos-protection", icon: ShieldCheck },
        { label: pick(locale, { pl: "Program partnerski", en: "Partner program", ru: "Партнёрская программа", uk: "Партнерська програма", fr: "Programme partenaire" }), description: pick(locale, { pl: "Dla serwerów, społeczności i twórców", en: "For servers, communities and creators", ru: "Для серверов, сообществ и авторов", uk: "Для серверів, спільнот і авторів", fr: "Pour serveurs, communautés et créateurs" }), href: page("partner"), path: "partner", icon: Handshake },
        { label: pick(locale, { pl: "Kariera", en: "Careers", ru: "Карьера", uk: "Кар’єра", fr: "Carrières" }), description: pick(locale, { pl: "Dołącz do zespołu AlfaHost", en: "Join the AlfaHost team", ru: "Присоединяйтесь к команде AlfaHost", uk: "Приєднуйтеся до команди AlfaHost", fr: "Rejoignez l’équipe AlfaHost" }), href: page("careers"), path: "careers", icon: BriefcaseBusiness },
      ] },
      { title: n.legal, links: [
        { label: pick(locale, { pl: "Polityka prywatności", en: "Privacy policy", ru: "Конфиденциальность", uk: "Конфіденційність", fr: "Politique de confidentialité" }), description: "", href: page("privacy"), path: "privacy", icon: LockKeyhole },
        { label: pick(locale, { pl: "Regulamin", en: "Terms of service", ru: "Условия использования", uk: "Умови користування", fr: "Conditions d’utilisation" }), description: "", href: page("terms"), path: "terms", icon: FileText },
        { label: pick(locale, { pl: "Polityka cookies", en: "Cookie policy", ru: "Файлы cookie", uk: "Файли cookie", fr: "Politique de cookies" }), description: "", href: page("cookies"), path: "cookies", icon: Cookie },
      ] },
    ] },
    { id: "support", label: n.help, sections: [
      { title: n.help, links: [
        { label: t.faq, description: "", href: page("faq"), path: "faq", icon: CircleHelp },
        { label: pick(locale, { pl: "Dokumentacja", en: "Documentation", ru: "Документация", uk: "Документація", fr: "Documentation" }), description: "", href: "https://docs.alfahost.eu/", path: "", icon: BookOpen },
        { label: t.contact, description: "support@alfahost.eu · admin@alfahost.eu", href: page("contact"), path: "contact", icon: Mail },
      ] },
    ] },
  ] as const;
  const close = () => { setActiveMenu(null); setOpen(false); };

  return (
    <>
    <PromoBar locale={locale} />
    <header className={styles.header} ref={header} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className={`container ${styles.inner}`}>
        <Link href={localeHref(locale)} className={styles.brand} onClick={close}>
          <WolfMark className={styles.mark} /><span className={styles.word}>ALFA<span>HOST</span></span>
        </Link>
        <nav id="site-navigation" className={`${styles.navigation} ${open ? styles.navigationOpen : ""}`} aria-label={n.navigation}>
          <Link href={localeHref(locale)} className={styles.link} aria-current={!path ? "page" : undefined} onClick={close}>{t.home}</Link>
          {groups.map((group) => {
            const expanded = activeMenu === group.id;
            const current = group.sections.some(section => section.links.some(item => item.path === path))
              || (group.id === "products" && (path === "hosting" || path?.startsWith("offer/") || path?.startsWith("self-hosted/")));
            return (
              <div key={group.id} data-menu={group.id} className={styles.dropdown} onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node) && activeMenu === group.id) setActiveMenu(null);
              }}>
                <button type="button" className={`${styles.trigger} ${expanded ? styles.triggerOpen : ""}`} data-active={current} aria-expanded={expanded} aria-controls={`navigation-${group.id}`} onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setActiveMenu(expanded ? null : group.id);
                }} onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault(); trigger.current = event.currentTarget; setActiveMenu(group.id);
                    requestAnimationFrame(() => document.getElementById(`navigation-${group.id}`)?.querySelector("a")?.focus());
                  }
                }}>{group.label}<ChevronDown size={13} aria-hidden="true" /></button>
                {expanded && <div className={styles.dropdownPanel} id={`navigation-${group.id}`}>
                  {group.sections.map((section) => (
                    <div className={styles.menuGroup} key={section.title}>
                      <p className={styles.groupTitle}>{section.title}</p>
                      <ul>{section.links.map((item) => {
                        const Icon = item.icon;
                        return <li key={item.href}><Link href={item.href} className={styles.menuLink} aria-current={item.path && path === item.path ? "page" : undefined} onClick={close}>
                          <Icon size={18} strokeWidth={1.5} aria-hidden="true" /><span><strong className={styles.menuLabel}>{group.id === "products" && <LocationFlags location={item.path} locale={locale} />}{item.label}</strong>{item.description && <small>{item.description}</small>}{group.id === "products" && <MenuStartingPrice path={item.path} locale={locale} />}</span><ArrowUpRight size={13} className={styles.menuArrow} aria-hidden="true" />
                        </Link></li>;
                      })}</ul>
                    </div>
                  ))}
                  {"footer" in group && group.footer && (
                    <div className={styles.menuExtra}>
                      <Link
                        href={group.footer.href}
                        className={styles.extraLink}
                        aria-current={path === group.footer.path ? "page" : undefined}
                        onClick={close}
                      >
                        <LayoutGrid size={14} strokeWidth={1.6} aria-hidden="true" />
                        <span>{group.footer.label}</span>
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>}
              </div>
            );
          })}
          <div className={styles.mobileMeta}>
            <LocaleControls locale={locale} languageLabel={t.language} currencyLabel={t.currency} path={path} />
            <ThemeToggle locale={locale} />
            <a href={legalEntity.panel} className={styles.panel}>{t.panel}</a>
          </div>
        </nav>
        <div className={styles.actions}>
          <div className={styles.desktopLocale}><LocaleControls locale={locale} languageLabel={t.language} currencyLabel={t.currency} path={path} /></div>
          <ThemeToggle locale={locale} />
          <a href={legalEntity.panel} className={styles.panel}>{t.panel}<ArrowUpRight size={14} aria-hidden="true" /></a>
          <button ref={burger} type="button" className={styles.burger} aria-label={open ? t.closeMenu : t.openMenu} aria-expanded={open} aria-controls="site-navigation" onClick={(event) => {
            setOpen(!open);
            setActiveMenu(null);
            if (!open && event.detail === 0) {
              requestAnimationFrame(() => header.current?.querySelector<HTMLElement>("nav a")?.focus());
            }
          }}>{open ? Icons.close : Icons.menu}</button>
        </div>
      </div>
    </header>
    </>
  );
}
