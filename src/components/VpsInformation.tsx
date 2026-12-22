import { Check } from "lucide-react";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import styles from "./VpsInformation.module.css";
import { getPlan } from "@/i18n/dictionaries";

const systems = [
  { name: "Ubuntu 24.04 LTS", id: "os-14" },
  { name: "Ubuntu 22.04 LTS", id: "os-7" },
  { name: "Debian 12", id: "os-12" },
  { name: "Debian 13", id: "os-13" },
  { name: "Rocky Linux 9", id: "os-9" },
  { name: "AlmaLinux 9", id: "os-8" },
  { name: "Windows Server 2025", id: "os-20" },
  { name: "Windows Server 2022", id: "os-21" },
];

const copy = {
  pl: {
    title: "VPS KVM pod Twoje projekty",
    lead: "Wybierz lokalizację w Polsce, Niemczech lub Holandii, dobierz zasoby i system operacyjny. Pełny dostęp administracyjny pozwala przygotować środowisko do własnych aplikacji i usług.",
    features: [
      { title: "Wirtualizacja KVM", text: "Własne środowisko systemowe i pełny dostęp administracyjny. Konfigurujesz aplikacje, konta użytkowników i usługi zgodnie z potrzebami projektu." },
      { title: "Publiczne IPv4 i sieć 1 Gbit/s", text: "Udostępniaj aplikacje i usługi przez publiczny adres IPv4. Port sieciowy 1 Gbit/s jest częścią oferty VPS KVM." },
      { title: "Dyski SSD i wybór zasobów", text: "Porównaj przydział CPU, pamięć RAM i pojemność SSD przy każdym pakiecie. Dobierz konfigurację do aplikacji, baz danych, środowisk testowych lub paneli." },
      { title: "Trzy lokalizacje", text: "VPS PL działa w Polsce na Intel Xeon E3-1225 v6. VPS DE działa we Frankfurcie na AMD EPYC 7551P. VPS NL korzysta z Intel i9-10900K w Holandii. Aktualną cenę i dostępność sprawdzisz na karcie konfiguracji." },
    ],
    osTitle: "Dostępne systemy operacyjne", osLead: "Dystrybucje Linux oraz Windows Server dostępne dla VPS KVM DE i NL. Dobierz system do oprogramowania, z którego korzystasz.",
    contact: "Pomoc w wyborze VPS", compare: "Porównaj lokalizacje", 
  },
  en: {
    title: "KVM VPS for your projects",
    lead: "Choose Poland, Germany or the Netherlands, select your resources and operating system. Full administrative access lets you prepare an environment for your own applications and services.",
    features: [
      { title: "KVM virtualisation", text: "Your own operating system environment with full administrative access. Configure applications, user accounts and services for your project." },
      { title: "Public IPv4 and a 1 Gbit/s port", text: "Expose applications and services through a public IPv4 address. A 1 Gbit/s network port is included in the KVM VPS offer." },
      { title: "SSD storage and configurable resources", text: "Compare CPU allocation, RAM and SSD capacity on each package. Choose resources for applications, databases, test environments or control panels." },
      { title: "Three locations", text: "VPS PL runs in Poland on Intel Xeon E3-1225 v6. VPS DE runs in Frankfurt on AMD EPYC 7551P. VPS NL uses Intel i9-10900K in the Netherlands. Check each configuration for current pricing and availability." },
    ],
    osTitle: "Available operating systems", osLead: "Linux distributions and Windows Server are available for KVM VPS DE and NL. Choose an operating system suited to your software.",
    contact: "Help choosing a VPS", compare: "Compare locations",
  },
  ru: {
    title: "KVM VPS для ваших проектов",
    lead: "Выберите Польшу, Германию или Нидерланды, ресурсы и операционную систему. Полный административный доступ позволяет подготовить среду для собственных приложений и сервисов.",
    features: [
      { title: "Виртуализация KVM", text: "Собственная системная среда с полным административным доступом. Настраивайте приложения, учётные записи и сервисы под задачи проекта." },
      { title: "Публичный IPv4 и порт 1 Гбит/с", text: "Публикуйте приложения и сервисы через публичный IPv4. Сетевой порт 1 Гбит/с входит в предложение KVM VPS." },
      { title: "SSD и выбор ресурсов", text: "Сравните CPU, RAM и объём SSD в каждом тарифе. Подберите конфигурацию для приложений, баз данных, тестовых сред или панелей управления." },
      { title: "Три локации", text: "VPS PL работает в Польше на Intel Xeon E3-1225 v6. VPS DE работает во Франкфурте на AMD EPYC 7551P. VPS NL использует Intel i9-10900K в Нидерландах. Актуальная цена и наличие указаны в конфигурации." },
    ],
    osTitle: "Доступные операционные системы", osLead: "Дистрибутивы Linux и Windows Server доступны для KVM VPS DE и NL. Выберите систему под ваше программное обеспечение.",
    contact: "Помощь с выбором VPS", compare: "Сравнить локации",
  },
  uk: {
    title: "KVM VPS для ваших проєктів",
    lead: "Оберіть Польщу, Німеччину або Нідерланди, ресурси та операційну систему. Повний адміністративний доступ дає змогу підготувати середовище для власних застосунків і сервісів.",
    features: [
      { title: "Віртуалізація KVM", text: "Власне системне середовище з повним адміністративним доступом. Налаштовуйте застосунки, облікові записи та сервіси під задачі проєкту." },
      { title: "Публічна IPv4 і порт 1 Гбіт/с", text: "Публікуйте застосунки та сервіси через публічну адресу IPv4. Мережевий порт 1 Гбіт/с входить у пропозицію KVM VPS." },
      { title: "SSD і вибір ресурсів", text: "Порівняйте CPU, RAM і обсяг SSD у кожному пакеті. Підберіть конфігурацію для застосунків, баз даних, тестових середовищ або панелей керування." },
      { title: "Три локації", text: "VPS PL працює в Польщі на Intel Xeon E3-1225 v6. VPS DE працює у Франкфурті на AMD EPYC 7551P. VPS NL використовує Intel i9-10900K у Нідерландах. Актуальна ціна й наявність указані в конфігурації." },
    ],
    osTitle: "Доступні операційні системи", osLead: "Дистрибутиви Linux і Windows Server доступні для KVM VPS DE та NL. Оберіть систему під ваше програмне забезпечення.",
    contact: "Допомога з вибором VPS", compare: "Порівняти локації",
  },
  fr: {
    title: "VPS KVM pour vos projets",
    lead: "Choisissez la Pologne, l’Allemagne ou les Pays-Bas, puis vos ressources et votre système d’exploitation. L’accès administrateur complet vous permet de préparer l’environnement de vos applications et services.",
    features: [
      { title: "Virtualisation KVM", text: "Votre propre environnement système avec accès administrateur complet. Configurez applications, comptes utilisateurs et services selon votre projet." },
      { title: "IPv4 publique et port 1 Gbit/s", text: "Exposez vos applications et services via une adresse IPv4 publique. Un port réseau 1 Gbit/s est inclus dans l’offre VPS KVM." },
      { title: "Stockage SSD et ressources au choix", text: "Comparez CPU, RAM et capacité SSD pour chaque pack. Choisissez la configuration adaptée à vos applications, bases de données, environnements de test ou panels." },
      { title: "Trois localisations", text: "Le VPS PL tourne en Pologne sur Intel Xeon E3-1225 v6. Le VPS DE tourne à Francfort sur AMD EPYC 7551P. Le VPS NL utilise un Intel i9-10900K aux Pays-Bas. Consultez chaque configuration pour le prix et la disponibilité actuels." },
    ],
    osTitle: "Systèmes d’exploitation disponibles", osLead: "Distributions Linux et Windows Server disponibles pour les VPS KVM DE et NL. Choisissez le système adapté à vos logiciels.",
    contact: "Aide au choix d’un VPS", compare: "Comparer les localisations",
  },
};

const mailFeature = {
  pl: { title: "Poczta i rDNS", text: "Port pocztowy jest domyślnie odblokowany. Rekord rDNS dla adresu IP serwera zmienisz bezpośrednio w panelu." },
  en: { title: "Email and rDNS", text: "The mail port is open by default. You can change the rDNS record for your server’s IP address directly in the control panel." },
  ru: { title: "Почта и rDNS", text: "Почтовый порт открыт по умолчанию. Запись rDNS для IP-адреса сервера можно изменить прямо в панели управления." },
  uk: { title: "Пошта та rDNS", text: "Поштовий порт відкритий за замовчуванням. Запис rDNS для IP-адреси сервера можна змінити безпосередньо в панелі керування." },
  fr: { title: "Messagerie et rDNS", text: "Le port de messagerie est ouvert par défaut. Vous pouvez modifier l’enregistrement rDNS de l’adresse IP du serveur directement dans le panneau de contrôle." },
};

export default function VpsInformation({ locale, slug }: { locale: Locale; slug?: string }) {
  const polish = slug === "vps-kvm-pl";
  const plan = getPlan(locale, "vps-kvm-pl");
  const localSystems = ["os-13", "os-12", "os-14", "os-7", "os-8", "os-9"].map((id) => systems.find((system) => system.id === id)!);
  const plNote = { pl: "VPS PL: Debian 13, Debian 12, Ubuntu 24.04 LTS, Ubuntu 22.04 LTS, AlmaLinux 9 i Rocky Linux 9.", en: "VPS PL: Debian 13, Debian 12, Ubuntu 24.04 LTS, Ubuntu 22.04 LTS, AlmaLinux 9 and Rocky Linux 9.", ru: "VPS PL: Debian 13, Debian 12, Ubuntu 24.04 LTS, Ubuntu 22.04 LTS, AlmaLinux 9 и Rocky Linux 9.", uk: "VPS PL: Debian 13, Debian 12, Ubuntu 24.04 LTS, Ubuntu 22.04 LTS, AlmaLinux 9 і Rocky Linux 9.", fr: "VPS PL : Debian 13, Debian 12, Ubuntu 24.04 LTS, Ubuntu 22.04 LTS, AlmaLinux 9 et Rocky Linux 9." }[locale];
  const t = polish && plan ? {
    ...copy[locale],
    lead: plan.description,
    osLead: plNote,
    features: [
      copy[locale].features[0],
      { title: "Intel Xeon E3-1225 v6", text: `${plan.cpu} · ${plan.ram} RAM · ${plan.disk} SSD` },
      { title: "IPv4 · Anti-DDoS", text: plan.summary },
      mailFeature[locale],
    ],
  } : copy[locale];
  return <section className={`container ${styles.section}`}>
    <h2 className="sectionTitle">{t.title}</h2><p className={styles.lead}>{t.lead}</p>
    <div className={styles.features}>{t.features.map((item) => <article key={item.title}><h3><Check size={18} aria-hidden="true" />{item.title}</h3><p>{item.text}</p></article>)}</div>
    <div className={styles.systems}><h2>{t.osTitle}</h2><p className={styles.lead}>{t.osLead}</p>
      {!slug && <p className={styles.lead}>{plNote}</p>}
      <ul>{(polish ? localSystems : systems).map((system) => {
        const logo = system.name.startsWith("Ubuntu") ? "ubuntu" : system.name.startsWith("Debian") ? "debian" : system.name.startsWith("Rocky") ? "rockylinux" : system.name.startsWith("Alma") ? "almalinux" : "windows";
        return <li key={system.id} data-os-id={polish ? undefined : system.id}><span className={styles.osIcon}><Image src={asset(`/brands/${logo}.svg`)} alt="" width={24} height={24} /></span><span>{system.name}</span></li>;
      })}</ul>
    </div>
    <div className={styles.actions}><a href={localePath(locale, "vps")} className="btn btnGhost">{t.compare}</a><a href={localePath(locale, "contact")} className="btn btnPrimary">{t.contact}</a></div>
  </section>;
}
