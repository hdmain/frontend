import { Activity, ArrowRight, ArrowUpRight, Cpu, Globe2, Headset, ShieldCheck } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import ServerCluster from "./home/ServerCluster";
import { Button } from "./ui/button";
import styles from "./Hero.module.css";

type Props = { t: Dictionary["hero"]; locale: Locale };

const copy = {
  en: {
    region: "European infrastructure",
    title: ["High-performance", "server hosting"],
    lead: "Deploy game servers, VPS and dedicated hardware across Europe with low latency and always-on DDoS protection.",
    actions: ["Explore plans", "Contact us"],
    features: [
      ["99.9% uptime", "Redundant network links"],
      ["DDoS protection", "10+ Tbps filtering capacity"],
      ["Low latency", "3 European locations"],
      ["Modern hardware", "AMD Ryzen & Intel"],
    ],
  },
  pl: {
    region: "Europejska infrastruktura",
    title: ["Hosting o wysokiej", "wydajności"],
    lead: "Uruchom serwery gier, VPS i serwery dedykowane w Europie. Niskie opóźnienia i stała ochrona DDoS w każdym planie.",
    actions: ["Zobacz plany", "Kontakt"],
    features: [
      ["99,9% dostępności", "Redundantne łącza"],
      ["Ochrona DDoS", "Filtracja 10+ Tb/s"],
      ["Niskie opóźnienia", "3 lokalizacje w Europie"],
      ["Nowoczesny sprzęt", "AMD Ryzen i Intel"],
    ],
  },
  ru: {
    region: "Инфраструктура в Европе",
    title: ["Мощный хостинг", "в Европе"],
    lead: "Запускайте игровые серверы, VPS и выделенные серверы с низкой задержкой и постоянной защитой от DDoS.",
    actions: ["Смотреть тарифы", "Связаться"],
    features: [
      ["99,9% доступности", "Резервные каналы связи"],
      ["Защита от DDoS", "Фильтрация 10+ Тбит/с"],
      ["Низкая задержка", "3 локации в Европе"],
      ["Процессоры", "AMD Ryzen и Intel"],
    ],
  },
  uk: {
    region: "Інфраструктура в Європі",
    title: ["Потужний хостинг", "у Європі"],
    lead: "Запускайте ігрові сервери, VPS і виділені сервери з низькою затримкою та постійним захистом від DDoS.",
    actions: ["Переглянути тарифи", "Зв’язатися"],
    features: [
      ["99,9% доступності", "Резервні канали зв’язку"],
      ["Захист від DDoS", "Фільтрація 10+ Тбіт/с"],
      ["Низька затримка", "3 локації в Європі"],
      ["Процесори", "AMD Ryzen та Intel"],
    ],
  },
  fr: {
    region: "Infrastructure européenne",
    title: ["Hébergement", "haute performance"],
    lead: "Déployez vos serveurs de jeu, VPS et serveurs dédiés en Europe avec une faible latence et une protection DDoS permanente.",
    actions: ["Voir les offres", "Nous contacter"],
    features: [
      ["99,9 % de disponibilité", "Liaisons redondantes"],
      ["Protection DDoS", "Filtrage de 10+ Tb/s"],
      ["Faible latence", "3 sites en Europe"],
      ["Matériel moderne", "AMD Ryzen et Intel"],
    ],
  },
};

const benefits = [
  { icon: Activity, href: "#why" },
  { icon: ShieldCheck, href: "#protection" },
  { icon: Globe2, href: "infrastructure" },
  { icon: Cpu, href: "#why" },
];

export default function Hero({ t, locale }: Props) {
  const { region, title, lead, actions, features } = copy[locale];
  return (
    <section id="top" className={styles.hero} lang={locale}>
      <div className={styles.backdrop}>
        <div className={`container ${styles.stage}`}>
          <div className={styles.copy}>
            <a className={styles.region} href={localePath(locale, "infrastructure")}>
              {region}<ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <h1 className={styles.headline}>{title[0]} <span>{title[1]}<b>.</b></span></h1>
            <p className={styles.lede}>{lead}</p>
            <div className={styles.actions}>
              <Button render={<a href="#services" />} nativeButton={false} role="link" size="lg">
                {actions[0]}<ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button render={<a href={localePath(locale, "contact")} />} nativeButton={false} role="link" size="lg" variant="outline">
                <Headset size={17} aria-hidden="true" />{actions[1]}
              </Button>
            </div>
          </div>
          <ServerCluster locale={locale} />
        </div>
      </div>
      <div className={styles.benefitBar}>
        <ul className={`container ${styles.positives}`} aria-label={t.positivesLabel}>
          {benefits.map(({ icon: Icon, href }, index) => (
            <li key={features[index][0]}>
              <a href={href.startsWith("#") ? href : localePath(locale, href)}>
                <Icon size={28} strokeWidth={1.55} aria-hidden="true" />
                <div><strong>{features[index][0]}</strong><p>{features[index][1]}</p></div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
