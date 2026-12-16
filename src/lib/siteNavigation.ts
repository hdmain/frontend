import type { Locale } from "@/i18n/config";

export const siteSections = ["hosting", "game-servers", "nat-vps", "vps", "infrastructure", "ddos-protection", "faq", "contact", "brand-assets"] as const;
export type SiteSection = (typeof siteSections)[number];
export const serviceNavigationCopy = {
  pl: { viewAll: "Zobacz wszystkie", back: "Wróć do usług", catalog: "Wszystkie produkty", catalogLead: "Pełny katalog hostingu: serwery gier, VPS, aplikacje i serwery dedykowane." },
  en: { viewAll: "View all", back: "Back to services", catalog: "All products", catalogLead: "Full hosting catalogue: game servers, VPS, apps and dedicated servers." },
  ru: { viewAll: "Смотреть все", back: "Назад к услугам", catalog: "Все продукты", catalogLead: "Полный каталог хостинга: игровые серверы, VPS, приложения и выделенные серверы." },
  uk: { viewAll: "Переглянути всі", back: "Назад до послуг", catalog: "Усі продукти", catalogLead: "Повний каталог хостингу: ігрові сервери, VPS, застосунки та виділені сервери." },
  fr: { viewAll: "Tout voir", back: "Retour aux services", catalog: "Tous les produits", catalogLead: "Le catalogue complet : serveurs de jeu, VPS, applications et serveurs dédiés." },
} satisfies Record<Locale, Record<string, string>>;
export const serverLocationCopy: Record<Locale, string> = {
  pl: "Serwery gier i VPS NAT w Polsce. VPS KVM w Niemczech i Holandii.",
  en: "Game servers and NAT VPS in Poland. KVM VPS in Germany and the Netherlands.",
  ru: "Игровые серверы и NAT VPS в Польше. KVM VPS в Германии и Нидерландах.",
  uk: "Ігрові сервери та NAT VPS у Польщі. KVM VPS у Німеччині та Нідерландах.",
  fr: "Serveurs de jeu et VPS NAT en Pologne. VPS KVM en Allemagne et aux Pays-Bas.",
};
export function offerImage(slug: string, _category?: string) {
  if (slug === "vps-kvm-pl") return "/offers/vps.jpg";
  if (slug === "torrent-box" || slug === "webhost" || slug === "discord") return `/offers/${slug}.webp`;
  if (slug === "vps-kvm-de" || slug === "vps-kvm-nl") return `/offers/${slug}.webp`;
  return `/offers/${slug}.jpg`;
}
export function offerLocation(locale: Locale, slug: string) {
  const poland: Record<Locale, string> = { pl: "Polska", en: "Poland", ru: "Польша", uk: "Польща", fr: "Pologne" };
  if (slug === "torrent-box" || slug === "webhost" || slug === "vps-kvm-pl") return poland[locale];
  const country: Record<Locale, string> = slug === "vps-kvm-de" ? { pl: "Frankfurt, Niemcy", en: "Frankfurt, Germany", ru: "Франкфурт, Германия", uk: "Франкфурт, Німеччина", fr: "Francfort, Allemagne" }
    : slug === "vps-kvm-nl" ? { pl: "Holandia", en: "The Netherlands", ru: "Нидерланды", uk: "Нідерланди", fr: "Pays-Bas" }
    : slug === "dedicated" ? { pl: "Unia Europejska", en: "European Union", ru: "Европейский союз", uk: "Європейський Союз", fr: "Union européenne" }
    : { pl: "Warszawa, Polska", en: "Warsaw, Poland", ru: "Варшава, Польша", uk: "Варшава, Польща", fr: "Varsovie, Pologne" };
  return country[locale];
}
export const navigationCopy = {
  pl: { about: "O nas", help: "Pomoc", products: "Hosting", infrastructure: "Infrastruktura", legal: "Informacje prawne", all: "Wszystkie", allDesc: "Pełny katalog produktów z kategoriami", games: "Serwery gier", nat: "VPS NAT", vps: "VPS", gamesDesc: "Ponad 100 gier i boty Discord", natDesc: "Małe projekty i środowiska testowe", vpsDesc: "KVM w Polsce, Niemczech i Holandii", infrastructureDesc: "Sprzęt i centrum danych w Warszawie", ddosDesc: "Ochrona PletX w każdym planie", configurations: "Wybierz konfigurację", chooseGame: "Wybierz grę lub bota", helpTitle: "Jak możemy pomóc?", home: "Strona główna", navigation: "Nawigacja główna" },
  en: { about: "About us", help: "Support", products: "Hosting", infrastructure: "Infrastructure", legal: "Legal", all: "All", allDesc: "Full product catalogue with categories", games: "Game servers", nat: "NAT VPS", vps: "VPS", gamesDesc: "100+ games and Discord bots", natDesc: "Small projects and test environments", vpsDesc: "KVM in Poland, Germany and the Netherlands", infrastructureDesc: "Hardware and our Warsaw data centre", ddosDesc: "PletX protection on every plan", configurations: "Choose a configuration", chooseGame: "Choose a game or bot", helpTitle: "How can we help?", home: "Home", navigation: "Primary navigation" },
  ru: { about: "О нас", help: "Поддержка", products: "Хостинг", infrastructure: "Инфраструктура", legal: "Правовая информация", all: "Все", allDesc: "Полный каталог продуктов с категориями", games: "Игровые серверы", nat: "NAT VPS", vps: "VPS", gamesDesc: "Более 100 игр и Discord-боты", natDesc: "Небольшие проекты и тестовые среды", vpsDesc: "KVM в Польше, Германии и Нидерландах", infrastructureDesc: "Оборудование и дата-центр в Варшаве", ddosDesc: "Защита PletX в каждом тарифе", configurations: "Выбрать конфигурацию", chooseGame: "Выберите игру или бота", helpTitle: "Как мы можем помочь?", home: "Главная", navigation: "Основная навигация" },
  uk: { about: "Про нас", help: "Підтримка", products: "Хостинг", infrastructure: "Інфраструктура", legal: "Правова інформація", all: "Усі", allDesc: "Повний каталог продуктів за категоріями", games: "Ігрові сервери", nat: "NAT VPS", vps: "VPS", gamesDesc: "Понад 100 ігор і Discord-боти", natDesc: "Невеликі проєкти та тестові середовища", vpsDesc: "KVM у Польщі, Німеччині та Нідерландах", infrastructureDesc: "Обладнання та дата-центр у Варшаві", ddosDesc: "Захист PletX у кожному тарифі", configurations: "Обрати конфігурацію", chooseGame: "Оберіть гру або бота", helpTitle: "Як ми можемо допомогти?", home: "Головна", navigation: "Основна навігація" },
  fr: { about: "À propos", help: "Support", products: "Hébergement", infrastructure: "Infrastructure", legal: "Mentions légales", all: "Tout", allDesc: "Catalogue complet par catégories", games: "Serveurs de jeu", nat: "VPS NAT", vps: "VPS", gamesDesc: "Plus de 100 jeux et bots Discord", natDesc: "Petits projets et environnements de test", vpsDesc: "KVM en Pologne, en Allemagne et aux Pays-Bas", infrastructureDesc: "Matériel et datacenter à Varsovie", ddosDesc: "Protection PletX sur chaque offre", configurations: "Choisir une configuration", chooseGame: "Choisissez un jeu ou un bot", helpTitle: "Comment pouvons-nous aider ?", home: "Accueil", navigation: "Navigation principale" },
} satisfies Record<Locale, Record<string, string>>;

export function isSiteSection(value: string): value is SiteSection {
  return siteSections.some((section) => section === value);
}

export function offerPagePath(slug: string) {
  if (slug === "vps-nat") return "nat-vps";
  if (slug === "vps" || slug === "vps-kvm-de" || slug === "vps-kvm-nl") return `offer/${slug === "vps" ? "vps-kvm-de" : slug}`;
  return `offer/${slug}`;
}
