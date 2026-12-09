import { isOfferAvailable } from "@/lib/offerAvailability";
import type { Locale } from "./config";
import papiOffers from "./papi-offers.json";

export type OfferPlan = {
  name: string;
  /** Key under /offers/{slug}.jpg */
  slug: string;
  available?: boolean;
  cpu: string;
  ram: string;
  disk: string;
  price: string;
  summary: string;
  description: string;
  idealFor: string;
  highlights: string[];
  includes: string[];
  /** PAPI category, used to keep game catalogues in sync with new offers. */
  category?: string;
};

export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    home: string;
    why: string;
    services: string;
    antiddos: string;
    offer: string;
    faq: string;
    contact: string;
    panel: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    currency: string;
  };
  hero: {
    lede: string;
    ctaOffer: string;
    ctaContact: string;
    positivesLabel: string;
    positives: { title: string; copy: string }[];
    phrases: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    learnMore: string;
    items: {
      title: string;
      desc: string;
      points: string[];
    }[];
  };
  advisor: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    lead: string;
    prompt: string;
    recommendation: string;
    explore: string;
    includedTitle: string;
    included: string[];
    stepsTitle: string;
    steps: { value: string; title: string; copy: string }[];
    choices: {
      title: string;
      shortLabel: string;
      copy: string;
      location: string;
      highlights: string[];
      href: string;
    }[];
  };
  protection: {
    eyebrow: string;
    title: string;
    lead: string;
    card1Title: string;
    card1Body: string;
    stat1Value: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    card2Title: string;
    points: string[];
  };
  why: {
    eyebrow: string;
    titleBefore: string;
    titleBrand: string;
    lead: string;
    items: { value: string; title: string; copy: string }[];
  };
  offer: {
    eyebrow: string;
    title: string;
    lead: string;
    from: string;
    perMonth: string;
    available: string;
    unavailable: string;
    goToOffer: string;
    orderSubject: string;
    backToOffer: string;
    orderNow: string;
    hardwareTitle: string;
    idealForLabel: string;
    highlightsTitle: string;
    includesTitle: string;
    otherOffers: string;
    cpu: string;
    ram: string;
    disk: string;
    backups: string;
    databases: string;
    ports: string;
    publicPorts: string;
    players: string;
    antiddos: string;
    buyPackage: string;
    loadingOffer: string;
    catalog: {
      searchLabel: string;
      searchPlaceholder: string;
      productSearchLabel: string;
      productSearchPlaceholder: string;
      results: string;
      productResults: string;
      noResults: string;
      filtersLabel: string;
      filters: {
        all: string;
        popular: string;
        survival: string;
        shooter: string;
        sandbox: string;
        simulation: string;
        other: string;
        vps: string;
        apps: string;
        dedicated: string;
      };
    };
    plans: OfferPlan[];
  };
  faq: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    lead: string;
    items: { q: string; a: string }[];
  };
  footer: {
    about: string;
    products: string;
    company: string;
    legal: string;
    gameServers: string;
    vps: string;
    antiddos: string;
    why: string;
    faq: string;
    docs: string;
    contact: string;
    discord: string;
    privacy: string;
    terms: string;
    cookies: string;
    rights: string;
  };
  launch: {
    notice: string;
    moreInfo: string;
    promo: {
      badge: string;
      title: string;
      body: string;
      cta: string;
    };
  };
  legal: {
    updated: string;
  };
  cookies: {
    title: string;
    body: string;
    accept: string;
    policyLink: string;
    privacyLink: string;
  };
  comingSoon: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    points: string[];
    waitlist: {
      title: string;
      lead: string;
      emailLabel: string;
      emailPlaceholder: string;
      submit: string;
      success: string;
      duplicate: string;
      error: string;
      captchaError: string;
      emailError: string;
      consentLabel: string;
      consentError: string;
    };
    contactLabel: string;
    backHome: string;
    viewOffer: string;
    secondaryNavLabel: string;
  };
};

const en: Dictionary = {
  meta: {
    title: "AlfaHost - VPS, Game Servers & Anti-DDoS",
    description:
      "Fast VPS and game servers with DDoS protection included.",
  },
  nav: {
    home: "Home",
    why: "Why us",
    services: "Services",
    antiddos: "Anti-DDoS",
    offer: "Offer",
    faq: "FAQ",
    contact: "Contact",
    panel: "Client Panel",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    currency: "Currency",
  },
  hero: {
    lede: "Game servers and NAT VPS in Poland. KVM VPS in Germany and the Netherlands, with anti-DDoS included.",
    ctaOffer: "See the offer",
    ctaContact: "Contact",
    positivesLabel: "Why operators choose us",
    positives: [
      {
        title: "99.9% Uptime",
        copy: "Stable nodes and redundant links so your services stay reachable.",
      },
      {
        title: "Anti-DDoS",
        copy: "Always-on filtering on every plan, no add-on fees, no surprise outages.",
      },
      {
        title: "High performance",
        copy: "Modern CPUs, NVMe storage and clean EU routing for low latency.",
      },
    ],
    phrases: [
      "Power your next project.",
      "Game-ready nodes.",
      "DDoS protection included.",
    ],
  },
  services: {
    eyebrow: "What we offer",
    title: "Our services",
    lead: "Game servers and VPS, all with protection in every plan.",
    learnMore: "View offers",
    items: [
      {
        title: "Game Servers",
        desc: "100+ game server templates, including Minecraft, Rust, Palworld and Discord bots, with instant deploy and anti-DDoS included.",
        points: [
          "Instant setup",
          "Anti-DDoS included",
          "One-click mods & images",
          "Free subdomain option",
        ],
      },
      {
        title: "VPS Hosting",
        desc: "KVM VPS with NVMe storage, full root access, and predictable performance.",
        points: [
          "Full root / admin access",
          "NVMe SSD storage",
          "Instant OS install",
          "DDoS filtering on every plan",
        ],
      },
    ],
  },
  advisor: {
    eyebrow: "Plan finder",
    titleBefore: "Find the right",
    titleAccent: "starting point",
    lead: "Tell us what you are building and we will point you to the AlfaHost service designed for it.",
    prompt: "What are you running?",
    recommendation: "Recommended for you",
    explore: "Explore plans",
    includedTitle: "Built into every plan",
    included: ["Always-on Anti-DDoS filtering", "Human support when you need it", "EU-based infrastructure"],
    stepsTitle: "From idea to online",
    steps: [
      { value: "01", title: "Choose your workload", copy: "Start with the service that matches how you use it." },
      { value: "02", title: "Pick a configuration", copy: "Compare live packages, locations and available resources." },
      { value: "03", title: "Deploy with confidence", copy: "Bring your world, app or project online with protection included." },
    ],
    choices: [
      {
        shortLabel: "Play with friends",
        title: "Game server hosting",
        copy: "For Minecraft worlds, Rust wipes, Palworld sessions and Discord bots that need low-latency game-ready nodes.",
        location: "Warsaw, Poland",
        highlights: ["Fast game-ready deployment", "Mods and images in a few clicks", "Anti-DDoS for player traffic"],
        href: "game-servers",
      },
      {
        shortLabel: "Build & experiment",
        title: "NAT VPS",
        copy: "For development boxes, small services, bots and homelab-style projects where a flexible Linux server is the priority.",
        location: "Warsaw, Poland",
        highlights: ["Full root access", "20 public ports", "Flexible CPU, RAM and storage"],
        href: "nat-vps",
      },
      {
        shortLabel: "Run an application",
        title: "KVM VPS",
        copy: "For websites, APIs, CI runners and private services that benefit from a dedicated virtual server and public IPv4.",
        location: "Poland, Germany or the Netherlands",
        highlights: ["KVM virtualisation", "Public IPv4 and SSD storage", "Root access for your stack"],
        href: "vps",
      },
    ],
  },
  protection: {
    eyebrow: "PletX protection",
    title: "How PletX protects your Warsaw servers",
    lead: "All attack traffic is filtered before it reaches your nodes, so your game servers in Warsaw stay online during a DDoS.",
    card1Title: "Filtering before traffic reaches your nodes",
    card1Body:
      "Attacks hit the PletX point, get scrubbed there, and only clean traffic is routed to your servers in Warsaw, Poland.",
    stat1Value: "10+ Tbps",
    stat1Label: "filtration capacity",
    stat2Value: "Always-on",
    stat2Label: "stays on by default",
    card2Title: "What it means for your servers",
    points: [
      "Player traffic keeps flowing to your Warsaw nodes even during an attack",
      "Custom rules for your game ports, no manual config on your side",
      "No packet loss drama, so players stay connected",
      "Built for game traffic, ready in hours",
    ],
  },
  why: {
    eyebrow: "Get to know us",
    titleBefore: "Why",
    titleBrand: "AlfaHost",
    lead: "Hosting with protection on every plan, no hidden activation fees.",
    items: [
      {
        value: "EU nodes",
        title: "Low latency routing",
        copy: "Hardware placed for Central & Eastern Europe with clean peering paths.",
      },
      {
        value: "10+ Tbps",
        title: "DDoS without downtime",
        copy: "Filtering stays on by default so wipe nights and launches stay online.",
      },
      {
        value: "Ryzen / Intel",
        title: "Modern hardware",
        copy: "High-clock CPUs, ECC memory and NVMe disks, built for real workloads.",
      },
      {
        value: "Atman",
        title: "Warsaw Tier III+ data centre",
        copy: "Our Polish game and NAT VPS nodes run at Atman Warsaw. KVM VPS is available in Germany and the Netherlands.",
      },
    ],
  },
  offer: {
    eyebrow: "Explore the catalog",
    title: "Our offer",
    lead: "Sample configurations across our hosting catalog.",
    from: "From",
    perMonth: "/mo",
    available: "Available",
    unavailable: "Currently unavailable",
    goToOffer: "Go to offer",
    orderSubject: "Order",
    backToOffer: "Back to offer",
    orderNow: "Order now",
    hardwareTitle: "Hardware",
    idealForLabel: "Ideal for",
    highlightsTitle: "Key points",
    includesTitle: "What's included",
    otherOffers: "Other offers",
    cpu: "CPU",
    ram: "RAM",
    disk: "Disk",
    backups: "Backups",
    databases: "Databases",
    ports: "Extra ports",
    publicPorts: "Public ports",
    players: "Player limit",
    antiddos: "Anti-DDoS",
    buyPackage: "Order package",
    loadingOffer: "Loading offer…",
    catalog: {
      searchLabel: "Search game servers",
      searchPlaceholder: "Search by game name",
      productSearchLabel: "Search products",
      productSearchPlaceholder: "Search by product name",
      results: "Showing {shown} of {total} games",
      productResults: "Showing {shown} of {total} products",
      noResults: "No products match that search.",
      filtersLabel: "Filter by category",
      filters: {
        all: "All",
        popular: "Popular",
        survival: "Survival",
        shooter: "Shooter",
        sandbox: "Sandbox",
        simulation: "Simulation",
        other: "Other",
        vps: "VPS",
        apps: "Apps",
        dedicated: "Dedicated",
      },
    },
    plans: [
      {
        name: "Minecraft",
        slug: "minecraft",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "17 zł",
        summary: "Fast Minecraft nodes with instant deploy and anti-DDoS included.",
        description:
          "Run Vanilla, Paper, Purpur, Fabric or modpacks on high-clock Ryzen CPUs. Allocate RAM to match your player count, install plugins in a few clicks, and keep the world online under attack thanks to always-on filtering.",
        idealFor: "Survival, minigames, SMP communities and modded servers.",
        highlights: [
          "Instant setup after payment",
          "One-click mods, plugins and images",
          "Free subdomain option",
          "Full console and file access",
        ],
        includes: [
          "Anti-DDoS on every plan",
          "Automated backups schedule",
          "Java version switcher",
          "24/7 panel access",
          "EU low-latency routing",
        ],
      },
      {
        name: "Rust",
        slug: "rust",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "39 zł",
        summary: "Stable Rust hosting tuned for wipe nights and high player counts.",
        description:
          "Rust needs strong single-thread performance and clean networking. Our nodes are tuned for oxide plugins, custom maps and wipe-day spikes, with filtering that stays on so raiders hit your base, not your uplink.",
        idealFor: "Public wipe servers, clan servers and custom map projects.",
        highlights: [
          "High-clock Ryzen for entity-heavy maps",
          "Oxide / uMod friendly setup",
          "Fast NVMe for map and blueprint I/O",
          "DDoS mitigation during wipes",
        ],
        includes: [
          "Anti-DDoS on every plan",
          "Scheduled restarts and wipe helpers",
          "FTP / SFTP access",
          "Live console",
          "EU peering paths",
        ],
      },
      {
        name: "Discord Bot",
        slug: "discord",
        available: true,
        cpu: "",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "9 zł",
        summary: "Always-on VPS slices for Discord bots and small Node/Python apps.",
        description:
          "Keep bots online without babysitting a home PC. Deploy Node.js, Python or Docker workloads with root access, predictable RAM and enough CPU headroom for music, moderation and ticket bots.",
        idealFor: "Discord bots, webhooks, small APIs and background workers.",
        highlights: [
          "Low monthly entry price",
          "Full root / SSH access",
          "Process managers (pm2 / systemd)",
          "IPv4 ready for Discord gateways",
        ],
        includes: [
          "Anti-DDoS on every plan",
          "NVMe storage",
          "OS reinstall from panel",
          "Outbound network for Discord APIs",
          "Email support",
        ],
      },
      {
        name: "VPS NAT",
        slug: "vps-nat",
        available: true,
        cpu: "",
        ram: "256 MB–1 GB",
        disk: "5–10 GB",
        price: "5 zł",
        summary: "Affordable NAT VPS with 20 public ports for lightweight services and private projects.",
        description:
          "A compact virtual server with 20 public ports for small applications, test environments and services that do not require a dedicated public IPv4 address.",
        idealFor: "Small services, development environments and private projects.",
        highlights: [
          "NAT network access",
          "20 public ports",
          "Up to 1 GB RAM",
          "Up to 1 vCPU",
          "Storage up to 10 GB",
          "Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
        includes: [
          "Root access",
          "Anti-DDoS protection",
          "Two compact configurations",
          "OS: Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
      },
            {
        name: "VPS KVM · Germany",
        slug: "vps-kvm-de",
        available: true,
        cpu: "AMD EPYC",
        ram: "8–96 GB",
        disk: "75–500 GB SSD",
        price: "€5.50",
        summary: "Dedicated KVM VPS in Frankfurt - public IPv4, 1 Gbit/s, anti-DDoS.",
        description:
          "Retail list prices from the upstream catalog. Full root, public IPv4 and filtering on every plan.",
        idealFor: "Production apps, panels and backends in DE.",
        highlights: [
          "Full root access",
          "Public IPv4",
          "1 Gbit/s port",
          "PletX anti-DDoS",
        ],
        includes: [
          "KVM isolation",
          "SSD storage",
          "Provider panel SSO",
          "Power controls in AlfaHost",
        ],
      },
      {
        name: "VPS KVM · Netherlands",
        slug: "vps-kvm-nl",
        available: true,
        cpu: "Intel i9",
        ram: "4–64 GB",
        disk: "75–400 GB SSD",
        price: "€3.99",
        summary: "Dedicated KVM VPS in the Netherlands - public IPv4, 1 Gbit/s.",
        description:
          "Retail list prices from the upstream catalog. Full root and public IPv4.",
        idealFor: "Latency-sensitive apps and services in NL.",
        highlights: [
          "Full root access",
          "Public IPv4",
          "1 Gbit/s port",
          "Intel i9 hosts",
        ],
        includes: [
          "KVM isolation",
          "SSD storage",
          "Provider panel SSO",
          "Power controls in AlfaHost",
        ],
      },
      {
        name: "Palworld",
        slug: "palworld",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "52 zł",
        summary: "Dedicated Palworld slots with RAM headroom for busy multiplayer worlds.",
        description:
          "Palworld worlds grow fast, players, bases and pals eat memory. We size nodes for smooth multiplayer sessions, quick saves and protection that keeps your world reachable during peak hours.",
        idealFor: "Friends servers, community worlds and public Palworld hosts.",
        highlights: [
          "RAM-focused plans for large worlds",
          "Fast world save / load on NVMe",
          "Simple restart and config access",
          "Always-on DDoS filtering",
        ],
        includes: [
          "Anti-DDoS on every plan",
          "Automated backup option",
          "Console and file manager",
          "EU low-latency routing",
          "Mod / config friendly layout",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Need help?",
    titleBefore: "Frequently",
    titleAccent: "asked questions",
    lead: "Quick answers to what people ask before ordering.",
    items: [
      {
        q: "Is anti-DDoS free?",
        a: "Yes. Every plan includes multi-layer protection from day one, no activation fee and no paid add-on.",
      },
      {
        q: "How fast can I deploy?",
        a: "Most game images and VPS templates are ready within seconds after payment clears.",
      },
      {
        q: "Where are the servers?",
        a: "Game servers and NAT VPS run in Warsaw, Poland. KVM VPS is available in Frankfurt, Germany, and in the Netherlands. Dedicated servers are located in the EU.",
      },
    ],
  },
  footer: {
    about:
      "AlfaHost delivers premium game hosting and VPS with anti-DDoS included on every plan.",
    products: "Products",
    company: "Company",
    legal: "Legal",
    gameServers: "Game servers",
    vps: "VPS",
    antiddos: "Anti-DDoS",
    why: "Why AlfaHost",
    faq: "FAQ",
    docs: "Docs",
    contact: "Contact",
    discord: "Discord",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    cookies: "Cookie Policy",
    rights: "All rights reserved.",
  },
  legal: {
    updated: "Last updated",
  },
  cookies: {
    title: "Cookies & privacy",
    body: "We use necessary technologies to run the site securely (including preferences and captcha). No marketing trackers are used.",
    accept: "Got it",
    policyLink: "Cookie Policy",
    privacyLink: "Privacy Policy",
  },
  launch: {
    notice:
      "Orders and the client panel are not yet available. The platform is being prepared for launch.",
    moreInfo: "Service status",
    promo: {
      badge: "Launch offer",
      title: "15% off your first order",
      body: "Register on the waitlist before we go live and receive a preferential rate on your first purchase. Promotion details will be sent to your inbox at launch.",
      cta: "Join the waitlist",
    },
  },
  comingSoon: {
    metaTitle: "Service availability | AlfaHost",
    metaDescription:
      "Information on AlfaHost service availability and the platform launch schedule.",
    eyebrow: "Service availability",
    title: "Platform launch in preparation",
    lead: "Our hosting services are not yet available for purchase. The published offer is for reference only; sales and the client panel will be enabled with the official launch.",
    body: "We are finalising infrastructure, billing systems and the client panel. For pre-launch enquiries, please contact our support team.",
    points: [
      "Published pricing is indicative and may change prior to launch",
      "Order placement and client panel access are currently unavailable",
      "Early registrants receive a 15% discount on their first order at launch",
    ],
    waitlist: {
      title: "Early access registration",
      lead: "Leave your email address to secure a 15% discount on your first order once the platform goes live.",
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      submit: "Join the waitlist",
      success:
        "Thank you. A confirmation email has been sent to your inbox.",
      duplicate:
        "This address is already registered. If you need assistance, contact support@alfahost.eu.",
      error:
        "Registration could not be completed. Please try again or contact support@alfahost.eu.",
      captchaError: "Please complete the security verification.",
      emailError:
        "Please enter a valid email address (e.g. name@example.com).",
      consentLabel:
        "I agree to the processing of my email address for waitlist registration and launch notifications, as described in the Privacy Policy.",
      consentError: "Please accept the privacy notice to continue.",
    },
    contactLabel: "Contact support",
    backHome: "Return to homepage",
    viewOffer: "View offer",
    secondaryNavLabel: "Additional links",
  },
};

const pl: Dictionary = {
  meta: {
    title: "AlfaHost - VPS, serwery gier i Anty-DDoS",
    description:
      "Szybkie VPS-y i serwery gier z ochroną DDoS w standardzie.",
  },
  nav: {
    home: "Strona główna",
    why: "O nas",
    services: "Usługi",
    antiddos: "AntyDDoS",
    offer: "Oferta",
    faq: "FAQ",
    contact: "Kontakt",
    panel: "Panel klienta",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    language: "Język",
    currency: "Waluta",
  },
  hero: {
    lede: "Serwery gier i VPS NAT w Polsce. VPS KVM w Niemczech i Holandii, z anty-DDoS w cenie.",
    ctaOffer: "Zobacz ofertę",
    ctaContact: "Kontakt",
    positivesLabel: "Dlaczego wybierają nas",
    positives: [
      {
        title: "99.9% Uptime",
        copy: "Stabilne węzły i redundantne łącza, usługi zostają dostępne.",
      },
      {
        title: "Anty-DDoS",
        copy: "Filtrowanie zawsze włączone w każdym planie, bez dopłat i niespodzianek.",
      },
      {
        title: "Wysoka wydajność",
        copy: "Nowoczesne CPU, NVMe i czysty routing EU pod niskie opóźnienia.",
      },
    ],
    phrases: [
      "Moc dla Twoich projektów.",
      "Węzły gotowe na gry.",
      "Ochrona DDoS w cenie.",
    ],
  },
  services: {
    eyebrow: "Co oferujemy",
    title: "Nasze usługi",
    lead: "Serwery gier i VPS, ochrona w każdym planie.",
    learnMore: "Zobacz ofertę",
    items: [
      {
        title: "Serwery gier",
        desc: "Ponad 100 szablonów serwerów gier, w tym Minecraft, Rust, Palworld i boty Discord, z natychmiastowym startem oraz anty-DDoS w cenie.",
        points: [
          "Natychmiastowa konfiguracja",
          "Anty-DDoS w cenie",
          "Mody i obrazy jednym kliknięciem",
          "Opcja darmowej subdomeny",
        ],
      },
      {
        title: "Hosting VPS",
        desc: "VPS KVM z dyskami NVMe, pełnym rootem i przewidywalną wydajnością.",
        points: [
          "Pełny dostęp root/admin",
          "Dyski NVMe SSD",
          "Natychmiastowa instalacja systemu",
          "Filtrowanie DDoS w każdym planie",
        ],
      },
    ],
  },
  advisor: {
    eyebrow: "Wybór serwera",
    titleBefore: "Znajdź dobry",
    titleAccent: "punkt startowy",
    lead: "Powiedz, co tworzysz, a podpowiemy usługę AlfaHost dopasowaną do tego zastosowania.",
    prompt: "Co chcesz uruchomić?",
    recommendation: "Polecane dla Ciebie",
    explore: "Zobacz pakiety",
    includedTitle: "W każdym planie otrzymujesz",
    included: ["Stałe filtrowanie Anti-DDoS", "Pomoc człowieka, gdy jej potrzebujesz", "Infrastrukturę w Europie"],
    stepsTitle: "Od pomysłu do online",
    steps: [
      { value: "01", title: "Wybierz zastosowanie", copy: "Zacznij od usługi dopasowanej do sposobu użycia." },
      { value: "02", title: "Dobierz konfigurację", copy: "Porównaj aktualne pakiety, lokalizacje i dostępne zasoby." },
      { value: "03", title: "Wdróż pewnie", copy: "Uruchom świat gry, aplikację lub projekt z ochroną w cenie." },
    ],
    choices: [
      {
        shortLabel: "Graj ze znajomymi",
        title: "Hosting serwerów gier",
        copy: "Dla światów Minecraft, wipe'ów Rust, sesji Palworld i botów Discord, które potrzebują niskich opóźnień oraz węzłów do gier.",
        location: "Warszawa, Polska",
        highlights: ["Szybkie wdrożenie serwera gry", "Mody i obrazy w kilka kliknięć", "Anti-DDoS dla ruchu graczy"],
        href: "game-servers",
      },
      {
        shortLabel: "Twórz i testuj",
        title: "VPS NAT",
        copy: "Dla środowisk deweloperskich, małych usług, botów i projektów homelab, gdzie liczy się elastyczny serwer Linux.",
        location: "Warszawa, Polska",
        highlights: ["Pełny dostęp root", "20 publicznych portów", "Elastyczne CPU, RAM i miejsce"],
        href: "nat-vps",
      },
      {
        shortLabel: "Uruchom aplikację",
        title: "VPS KVM",
        copy: "Dla stron WWW, API, runnerów CI i prywatnych usług, które zyskują na osobnym serwerze wirtualnym oraz publicznym IPv4.",
        location: "Polska, Niemcy lub Holandia",
        highlights: ["Wirtualizacja KVM", "Publiczne IPv4 i dyski SSD", "Root dla Twojego stacku"],
        href: "vps",
      },
    ],
  },
  protection: {
    eyebrow: "Ochrona PletX",
    title: "Jak PletX chroni Twoje serwery w Warszawie",
    lead: "Cały ruch atakowy jest filtrowany zanim dotrze do Twoich węzłów, dzięki czemu Twoje serwery gier w Warszawie zostają online podczas DDoS.",
    card1Title: "Filtrowanie zanim ruch trafi do Twoich węzłów",
    card1Body:
      "Atak trafia w punkt PletX, tam jest wyczyszczany, a do Twoich serwerów w Warszawie (Polska) trafia już tylko czysty ruch.",
    stat1Value: "10+ Tbps",
    stat1Label: "przepustowość filtracji",
    stat2Value: "Zawsze włączone",
    stat2Label: "działa domyślnie",
    card2Title: "Co to oznacza dla Twoich serwerów",
    points: [
      "Ruch graczy leci do Twoich węzłów w Warszawie nawet podczas ataku",
      "Niestandardowe reguły pod porty Twoich gier, bez konfiguracji po Twojej stronie",
      "Bez dramatu z utratą pakietów, więc gracze nie wylatują",
      "Zbudowane pod ruch gier, gotowe w kilka godzin",
    ],
  },
  why: {
    eyebrow: "Poznaj nas",
    titleBefore: "Dlaczego",
    titleBrand: "AlfaHost",
    lead: "Hosting z ochroną w każdym planie, bez ukrytych opłat aktywacyjnych.",
    items: [
      {
        value: "Węzły EU",
        title: "Niskie opóźnienia",
        copy: "Sprzęt pod Europę Środkowo-Wschodnią z czystymi ścieżkami peeringu.",
      },
      {
        value: "10+ Tbps",
        title: "DDoS bez przestojów",
        copy: "Filtrowanie działa domyślnie, wipe'y i starty zostają online.",
      },
      {
        value: "Ryzen / Intel",
        title: "Nowoczesny sprzęt",
        copy: "Wysokie taktowanie, pamięć ECC i dyski NVMe, pod realne obciążenia.",
      },
      {
        value: "Atman",
        title: "DC Tier III+ w Warszawie",
        copy: "Polskie węzły gier i VPS NAT działają w Atman w Warszawie. VPS KVM jest dostępny w Niemczech i Holandii.",
      },
    ],
  },
  offer: {
    eyebrow: "Poznaj ofertę",
    title: "Nasza oferta",
    lead: "Przykładowe konfiguracje z naszego katalogu hostingu.",
    from: "Od",
    perMonth: "/mies.",
    available: "Dostępne",
    unavailable: "Obecnie niedostępne",
    goToOffer: "Przejdź do oferty",
    orderSubject: "Zamówienie",
    backToOffer: "Wróć do oferty",
    orderNow: "Zamów teraz",
    hardwareTitle: "Sprzęt",
    idealForLabel: "Idealne dla",
    highlightsTitle: "Najważniejsze",
    includesTitle: "W cenie",
    otherOffers: "Inne oferty",
    cpu: "CPU",
    ram: "RAM",
    disk: "Dysk",
    backups: "Backupy",
    databases: "Bazy danych",
    ports: "Dodatkowe porty",
    publicPorts: "Porty publiczne",
    players: "Limit graczy",
    antiddos: "Anti-DDoS",
    buyPackage: "Zamów pakiet",
    loadingOffer: "Ładowanie oferty…",
    catalog: {
      searchLabel: "Szukaj serwerów gier",
      searchPlaceholder: "Szukaj po nazwie gry",
      productSearchLabel: "Szukaj produktów",
      productSearchPlaceholder: "Szukaj po nazwie produktu",
      results: "Wyświetlono {shown} z {total} gier",
      productResults: "Wyświetlono {shown} z {total} produktów",
      noResults: "Nie znaleziono pasujących produktów.",
      filtersLabel: "Filtruj według kategorii",
      filters: {
        all: "Wszystkie",
        popular: "Popularne",
        survival: "Survival",
        shooter: "Strzelanki",
        sandbox: "Sandbox",
        simulation: "Symulacje",
        other: "Inne",
        vps: "VPS",
        apps: "Aplikacje",
        dedicated: "Dedykowane",
      },
    },
    plans: [
      {
        name: "Minecraft",
        slug: "minecraft",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "17 zł",
        summary: "Szybkie węzły Minecraft z natychmiastowym startem i anty-DDoS w cenie.",
        description:
          "Uruchom Vanilla, Paper, Purpur, Fabric albo modpacki na Ryzenach z wysokim taktowaniem. Dobierz RAM do liczby graczy, instaluj pluginy w kilka kliknięć i trzymaj świat online dzięki ciągłemu filtrowaniu.",
        idealFor: "Survival, minigierki, społeczności SMP i serwery z modami.",
        highlights: [
          "Start zaraz po płatności",
          "Mody, pluginy i obrazy jednym kliknięciem",
          "Opcja darmowej subdomeny",
          "Pełny dostęp do konsoli i plików",
        ],
        includes: [
          "Anty-DDoS w każdym planie",
          "Harmonogram kopii zapasowych",
          "Przełącznik wersji Javy",
          "Panel 24/7",
          "Routing EU o niskich opóźnieniach",
        ],
      },
      {
        name: "Rust",
        slug: "rust",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "39 zł",
        summary: "Stabilny hosting Rust pod wipe'y i większą liczbę graczy.",
        description:
          "Rust wymaga mocnego single-thread i czystej sieci. Węzły są pod Oxide, custom mapy i skoki ruchu w dniu wipe, z filtrowaniem, które działa non-stop.",
        idealFor: "Publiczne wipe'y, serwery klanowe i custom mapy.",
        highlights: [
          "Wysokie taktowanie Ryzen pod ciężkie mapy",
          "Przyjazna konfiguracja Oxide / uMod",
          "Szybkie NVMe pod mapy i blueprinty",
          "Mitygacja DDoS podczas wipe'ów",
        ],
        includes: [
          "Anty-DDoS w każdym planie",
          "Restarty i helpery wipe",
          "Dostęp FTP / SFTP",
          "Konsola na żywo",
          "Ścieżki peeringu EU",
        ],
      },
      {
        name: "Bot Discord",
        slug: "discord",
        available: true,
        cpu: "",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "9 zł",
        summary: "Zawsze włączone slice'y pod boty Discord i małe aplikacje Node/Python.",
        description:
          "Trzymaj boty online bez domowego PC. Wdrażaj Node.js, Python albo Dockera z rootem, przewidywalnym RAM-em i zapasem CPU na boty muzyczne, moderacyjne i ticketowe.",
        idealFor: "Boty Discord, webhooki, małe API i workery w tle.",
        highlights: [
          "Niska cena wejścia",
          "Pełny root / SSH",
          "pm2 / systemd",
          "IPv4 pod bramki Discord",
        ],
        includes: [
          "Anty-DDoS w każdym planie",
          "Dysk NVMe",
          "Reinstalacja OS z panelu",
          "Sieć wychodząca do API Discord",
          "Wsparcie mailowe",
        ],
      },
      {
        name: "VPS NAT",
        slug: "vps-nat",
        available: true,
        cpu: "",
        ram: "256 MB–1 GB",
        disk: "5–10 GB",
        price: "5 zł",
        summary: "Ekonomiczny VPS NAT z 20 publicznymi portami do lekkich usług i prywatnych projektów.",
        description:
          "Kompaktowy serwer wirtualny z 20 publicznymi portami pod małe aplikacje, środowiska testowe i usługi, które nie wymagają własnego publicznego adresu IPv4.",
        idealFor: "Małe usługi, środowiska deweloperskie i prywatne projekty.",
        highlights: [
          "Dostęp do sieci przez NAT",
          "20 portów publicznych",
          "Do 1 GB pamięci RAM",
          "Do 1 vCPU",
          "Dysk do 10 GB",
          "Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
        includes: [
          "Dostęp root",
          "Ochrona anty-DDoS",
          "Dwie kompaktowe konfiguracje",
          "Systemy: Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
      },
            {
        name: "VPS KVM · Niemcy",
        slug: "vps-kvm-de",
        available: true,
        cpu: "AMD EPYC",
        ram: "8–96 GB",
        disk: "75–500 GB SSD",
        price: "€5.50",
        summary: "Dedykowany KVM VPS we Frankfurcie - publiczne IPv4, 1 Gbit/s, anti-DDoS.",
        description:
          "Ceny katalogowe 1:1 z upstreamu. Pełny root, publiczne IPv4 i filtrowanie w każdym planie.",
        idealFor: "Aplikacje produkcyjne, panele i backendy w DE.",
        highlights: [
          "Pełny dostęp root",
          "Publiczne IPv4",
          "Port 1 Gbit/s",
          "Anti-DDoS PletX",
        ],
        includes: [
          "Izolacja KVM",
          "Dysk SSD",
          "SSO do panelu providera",
          "Sterowanie zasilaniem w AlfaHost",
        ],
      },
      {
        name: "VPS KVM · Holandia",
        slug: "vps-kvm-nl",
        available: true,
        cpu: "Intel i9",
        ram: "4–64 GB",
        disk: "75–400 GB SSD",
        price: "€3.99",
        summary: "Dedykowany KVM VPS w Holandii - publiczne IPv4, 1 Gbit/s.",
        description:
          "Ceny katalogowe 1:1 z upstreamu. Pełny root i publiczne IPv4.",
        idealFor: "Usługi wrażliwe na opóźnienia w NL.",
        highlights: [
          "Pełny dostęp root",
          "Publiczne IPv4",
          "Port 1 Gbit/s",
          "Hosty Intel i9",
        ],
        includes: [
          "Izolacja KVM",
          "Dysk SSD",
          "SSO do panelu providera",
          "Sterowanie zasilaniem w AlfaHost",
        ],
      },
      {
        name: "Palworld",
        slug: "palworld",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "52 zł",
        summary: "Sloty Palworld z zapasem RAM pod zatłoczone światy multiplayer.",
        description:
          "Światy Palworld rosną szybko, gracze, bazy i pale zjadają pamięć. Dobieramy węzły pod płynną rozgrywkę, szybkie save'y i ochronę, która trzyma świat dostępny w peaku.",
        idealFor: "Serwery ze znajomymi, społeczności i publiczne hosty Palworld.",
        highlights: [
          "Plany z naciskiem na RAM",
          "Szybki zapis/odczyt świata na NVMe",
          "Prosty restart i dostęp do configu",
          "Ciągłe filtrowanie DDoS",
        ],
        includes: [
          "Anty-DDoS w każdym planie",
          "Opcja automatycznych backupów",
          "Konsola i menedżer plików",
          "Routing EU o niskich opóźnieniach",
          "Układ przyjazny modom / configom",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Potrzebujesz pomocy?",
    titleBefore: "Najczęściej",
    titleAccent: "zadawane pytania",
    lead: "Szybkie odpowiedzi na to, o co pytają przed zamówieniem.",
    items: [
      {
        q: "Czy ochrona anty-DDoS jest darmowa?",
        a: "Tak. Każdy plan obejmuje wielowarstwową ochronę od pierwszego dnia, bez opłaty aktywacyjnej i bez płatnych dodatków.",
      },
      {
        q: "Jak szybko uruchomicie serwer?",
        a: "Większość obrazów gier i szablonów VPS jest gotowa w kilka sekund po zaksięgowaniu płatności.",
      },
      {
        q: "Gdzie są serwery?",
        a: "Serwery gier i VPS NAT działają w Warszawie, w Polsce. VPS KVM jest dostępny we Frankfurcie w Niemczech oraz w Holandii. Serwery dedykowane znajdują się w UE.",
      },
    ],
  },
  footer: {
    about:
      "AlfaHost oferuje hosting gier i VPS z anty-DDoS w każdym planie.",
    products: "Produkty",
    company: "Firma",
    legal: "Informacje prawne",
    gameServers: "Serwery gier",
    vps: "VPS",
    antiddos: "Anty-DDoS",
    why: "Dlaczego AlfaHost",
    faq: "FAQ",
    docs: "Dokumentacja",
    contact: "Kontakt",
    discord: "Discord",
    privacy: "Polityka prywatności",
    terms: "Regulamin",
    cookies: "Polityka cookies",
    rights: "Wszelkie prawa zastrzeżone.",
  },
  legal: {
    updated: "Ostatnia aktualizacja",
  },
  cookies: {
    title: "Cookies i prywatność",
    body: "Stosujemy niezbędne technologie do bezpiecznego działania strony (preferencje i captcha). Nie używamy trackerów marketingowych.",
    accept: "Rozumiem",
    policyLink: "Polityka cookies",
    privacyLink: "Polityka prywatności",
  },
  launch: {
    notice:
      "Zamówienia oraz panel klienta nie są jeszcze dostępne. Trwa przygotowanie platformy do uruchomienia.",
    moreInfo: "Status usługi",
    promo: {
      badge: "Oferta startowa",
      title: "15% rabatu na pierwsze zamówienie",
      body: "Zapisz się na listę oczekujących przed uruchomieniem platformy i skorzystaj z preferencyjnej stawki przy pierwszym zakupie. Szczegóły promocji otrzymasz e-mailem w dniu startu.",
      cta: "Zapisz się na listę",
    },
  },
  comingSoon: {
    metaTitle: "Dostępność usług | AlfaHost",
    metaDescription:
      "Informacje o dostępności usług AlfaHost oraz harmonogramie uruchomienia platformy.",
    eyebrow: "Dostępność usług",
    title: "Przygotowanie platformy do uruchomienia",
    lead: "Usługi hostingowe nie są jeszcze dostępne do zakupu. Opublikowana oferta ma charakter informacyjny; sprzedaż oraz panel klienta zostaną udostępnione wraz z oficjalnym startem.",
    body: "Finalizujemy infrastrukturę, system rozliczeń oraz panel klienta. W sprawach przedstartowych prosimy o kontakt z działem wsparcia.",
    points: [
      "Opublikowane ceny mają charakter orientacyjny i mogą ulec zmianie przed startem",
      "Składanie zamówień oraz dostęp do panelu klienta są obecnie niedostępne",
      "Osoby zapisane na listę oczekujących otrzymają 15% rabatu na pierwsze zamówienie po starcie",
    ],
    waitlist: {
      title: "Zapis na listę oczekujących",
      lead: "Podaj adres e-mail, aby otrzymać 15% rabatu na pierwsze zamówienie po uruchomieniu platformy.",
      emailLabel: "Adres e-mail",
      emailPlaceholder: "adres@example.com",
      submit: "Zapisz się na listę",
      success:
        "Dziękujemy. Wiadomość potwierdzająca została wysłana na podany adres.",
      duplicate:
        "Ten adres jest już zapisany. W razie pytań prosimy o kontakt: support@alfahost.eu.",
      error:
        "Rejestracja nie powiodła się. Spróbuj ponownie lub skontaktuj się z nami: support@alfahost.eu.",
      captchaError: "Uzupełnij weryfikację bezpieczeństwa.",
      emailError:
        "Podaj prawidłowy adres e-mail (np. imię@domena.pl).",
      consentLabel:
        "Wyrażam zgodę na przetwarzanie mojego adresu e-mail w celu zapisu na listę oczekujących oraz powiadomień o starcie usług, zgodnie z Polityką prywatności.",
      consentError: "Aby kontynuować, zaakceptuj informację o prywatności.",
    },
    contactLabel: "Skontaktuj się ze wsparciem",
    backHome: "Powrót do strony głównej",
    viewOffer: "Przeglądaj ofertę",
    secondaryNavLabel: "Dodatkowe linki",
  },
};

const ru: Dictionary = {
  meta: {
    title: "AlfaHost - VPS, игровые серверы и Anti-DDoS",
    description:
      "Быстрые VPS и игровые серверы с защитой от DDoS в каждом тарифе.",
  },
  nav: {
    home: "Главная",
    why: "О нас",
    services: "Услуги",
    antiddos: "Anti-DDoS",
    offer: "Тарифы",
    faq: "FAQ",
    contact: "Контакты",
    panel: "Панель клиента",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    language: "Язык",
    currency: "Валюта",
  },
  hero: {
    lede: "Игровые серверы и NAT VPS в Польше. KVM VPS в Германии и Нидерландах, с защитой от DDoS в цене.",
    ctaOffer: "Смотреть тарифы",
    ctaContact: "Контакты",
    positivesLabel: "Почему выбирают нас",
    positives: [
      {
        title: "99.9% Uptime",
        copy: "Стабильные ноды и резервные каналы, сервисы остаются доступными.",
      },
      {
        title: "Anti-DDoS",
        copy: "Фильтрация всегда включена в каждом тарифе, без доплат и сюрпризов.",
      },
      {
        title: "Высокая производительность",
        copy: "Современные CPU, NVMe и чистый EU-роутинг для низкой задержки.",
      },
    ],
    phrases: [
      "Мощность для ваших проектов.",
      "Ноды для игр.",
      "DDoS-защита включена.",
    ],
  },
  services: {
    eyebrow: "Что мы предлагаем",
    title: "Наши услуги",
    lead: "Игровые серверы и VPS, защита в каждом тарифе.",
    learnMore: "Смотреть тарифы",
    items: [
      {
        title: "Игровые серверы",
        desc: "Более 100 шаблонов игровых серверов, включая Minecraft, Rust, Palworld и Discord-ботов, с мгновенным запуском и anti-DDoS в цене.",
        points: [
          "Мгновенная настройка",
          "Anti-DDoS включён",
          "Моды и образы в один клик",
          "Опция бесплатного поддомена",
        ],
      },
      {
        title: "VPS-хостинг",
        desc: "KVM VPS с NVMe, полным root-доступом и стабильной производительностью.",
        points: [
          "Полный root / admin",
          "Диски NVMe SSD",
          "Мгновенная установка ОС",
          "Фильтрация DDoS в каждом тарифе",
        ],
      },
    ],
  },
  advisor: {
    eyebrow: "Подбор сервера",
    titleBefore: "Найдите подходящую",
    titleAccent: "точку старта",
    lead: "Расскажите, что вы создаёте, и мы подскажем услугу AlfaHost, рассчитанную на эту задачу.",
    prompt: "Что вы запускаете?",
    recommendation: "Рекомендуем для вас",
    explore: "Смотреть пакеты",
    includedTitle: "В каждом тарифе есть",
    included: ["Постоянная фильтрация Anti-DDoS", "Поддержка человека, когда она нужна", "Инфраструктура в ЕС"],
    stepsTitle: "От идеи до онлайн",
    steps: [
      { value: "01", title: "Выберите задачу", copy: "Начните с услуги, соответствующей вашему сценарию." },
      { value: "02", title: "Подберите конфигурацию", copy: "Сравните актуальные пакеты, локации и доступные ресурсы." },
      { value: "03", title: "Запуститесь уверенно", copy: "Выведите игровой мир, приложение или проект онлайн с защитой в тарифе." },
    ],
    choices: [
      {
        shortLabel: "Играйте с друзьями",
        title: "Хостинг игровых серверов",
        copy: "Для миров Minecraft, вайпов Rust, сессий Palworld и Discord-ботов, которым нужны низкая задержка и готовые игровые ноды.",
        location: "Варшава, Польша",
        highlights: ["Быстрый запуск игрового сервера", "Моды и образы в несколько кликов", "Anti-DDoS для игрового трафика"],
        href: "game-servers",
      },
      {
        shortLabel: "Создавайте и тестируйте",
        title: "NAT VPS",
        copy: "Для dev-сред, небольших сервисов, ботов и homelab-проектов, где важнее всего гибкий Linux-сервер.",
        location: "Варшава, Польша",
        highlights: ["Полный root-доступ", "20 публичных портов", "Гибкие CPU, RAM и хранилище"],
        href: "nat-vps",
      },
      {
        shortLabel: "Запустите приложение",
        title: "KVM VPS",
        copy: "Для сайтов, API, CI-раннеров и приватных сервисов, которым полезны отдельный виртуальный сервер и публичный IPv4.",
        location: "Польша, Германия или Нидерланды",
        highlights: ["Виртуализация KVM", "Публичный IPv4 и SSD", "Root-доступ для вашего стека"],
        href: "vps",
      },
    ],
  },
  protection: {
    eyebrow: "Защита PletX",
    title: "Как PletX защищает ваши серверы в Варшаве",
    lead: "Весь атакующий трафик фильтруется до ваших нод, поэтому ваши игровые серверы в Варшаве остаются онлайн во время DDoS.",
    card1Title: "Фильтрация до того, как трафик попадёт к вам",
    card1Body:
      "Атака попадает в точку PletX, там очищается, и к вашим серверам в Варшаве (Польша) попадает только чистый трафик.",
    stat1Value: "10+ Tbps",
    stat1Label: "мощность фильтрации",
    stat2Value: "Всегда включено",
    stat2Label: "работает по умолчанию",
    card2Title: "Что это значит для ваших серверов",
    points: [
      "Трафик игроков идёт к вашим нодам в Варшаве даже во время атаки",
      "Кастомные правила под порты ваших игр, без настройки с вашей стороны",
      "Без потери пакетов, поэтому игроки не вылетают",
      "Сделано для игрового трафика, готово за часы",
    ],
  },
  why: {
    eyebrow: "Узнайте о нас",
    titleBefore: "Почему",
    titleBrand: "AlfaHost",
    lead: "Хостинг с защитой в каждом тарифе, без скрытых платежей за активацию.",
    items: [
      {
        value: "Ноды EU",
        title: "Низкая задержка",
        copy: "Оборудование для Центральной и Восточной Европы с чистыми маршрутами.",
      },
      {
        value: "10+ Tbps",
        title: "DDoS без простоев",
        copy: "Фильтрация включена по умолчанию, вайпы и запуски остаются онлайн.",
      },
      {
        value: "Ryzen / Intel",
        title: "Современное железо",
        copy: "Высокие частоты, ECC-память и NVMe, под реальные нагрузки.",
      },
      {
        value: "Atman",
        title: "ДЦ Tier III+ в Варшаве",
        copy: "Польские игровые ноды и NAT VPS работают в Atman в Варшаве. KVM VPS доступны в Германии и Нидерландах.",
      },
    ],
  },
  offer: {
    eyebrow: "Смотрите каталог",
    title: "Наши тарифы",
    lead: "Примеры конфигураций из нашего каталога хостинга.",
    from: "От",
    perMonth: "/мес.",
    available: "Доступно",
    unavailable: "Временно недоступно",
    goToOffer: "К тарифу",
    orderSubject: "Заказ",
    backToOffer: "Назад к тарифам",
    orderNow: "Заказать",
    hardwareTitle: "Железо",
    idealForLabel: "Подходит для",
    highlightsTitle: "Главное",
    includesTitle: "Что входит",
    otherOffers: "Другие тарифы",
    cpu: "CPU",
    ram: "RAM",
    disk: "Диск",
    backups: "Бэкапы",
    databases: "Базы данных",
    ports: "Доп. порты",
    publicPorts: "Публичные порты",
    players: "Лимит игроков",
    antiddos: "Anti-DDoS",
    buyPackage: "Заказать пакет",
    loadingOffer: "Загрузка тарифа…",
    catalog: {
      searchLabel: "Поиск игровых серверов",
      searchPlaceholder: "Поиск по названию игры",
      productSearchLabel: "Поиск продуктов",
      productSearchPlaceholder: "Поиск по названию продукта",
      results: "Показано {shown} из {total} игр",
      productResults: "Показано {shown} из {total} продуктов",
      noResults: "Подходящие продукты не найдены.",
      filtersLabel: "Фильтр по категории",
      filters: {
        all: "Все",
        popular: "Популярные",
        survival: "Выживание",
        shooter: "Шутеры",
        sandbox: "Песочница",
        simulation: "Симуляторы",
        other: "Другие",
        vps: "VPS",
        apps: "Приложения",
        dedicated: "Выделенные",
      },
    },
    plans: [
      {
        name: "Minecraft",
        slug: "minecraft",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "17 zł",
        summary: "Быстрые ноды Minecraft с мгновенным деплоем и anti-DDoS в цене.",
        description:
          "Запускайте Vanilla, Paper, Purpur, Fabric или модпаки на Ryzen с высокой частотой. Подберите RAM под онлайн, ставьте плагины в пару кликов и держите мир онлайн благодаря постоянной фильтрации.",
        idealFor: "Survival, мини-игры, SMP-сообщества и модовые серверы.",
        highlights: [
          "Запуск сразу после оплаты",
          "Моды, плагины и образы в один клик",
          "Опция бесплатного поддомена",
          "Полный доступ к консоли и файлам",
        ],
        includes: [
          "Anti-DDoS в каждом тарифе",
          "Расписание бэкапов",
          "Переключатель версии Java",
          "Панель 24/7",
          "EU-маршруты с низкой задержкой",
        ],
      },
      {
        name: "Rust",
        slug: "rust",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "39 zł",
        summary: "Стабильный хостинг Rust под вайпы и высокий онлайн.",
        description:
          "Rust требует сильный single-thread и чистую сеть. Ноды заточены под Oxide, кастомные карты и пики в день вайпа, с фильтрацией, которая всегда включена.",
        idealFor: "Публичные вайпы, клановые серверы и кастомные карты.",
        highlights: [
          "Высокая частота Ryzen под тяжёлые карты",
          "Удобный сетап Oxide / uMod",
          "Быстрый NVMe под карты и blueprint'ы",
          "Митигация DDoS во время вайпов",
        ],
        includes: [
          "Anti-DDoS в каждом тарифе",
          "Рестарты и хелперы вайпа",
          "FTP / SFTP",
          "Живая консоль",
          "EU peering",
        ],
      },
      {
        name: "Discord Bot",
        slug: "discord",
        available: true,
        cpu: "",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "9 zł",
        summary: "Постоянно онлайн срезы под Discord-ботов и небольшие Node/Python-приложения.",
        description:
          "Держите ботов онлайн без домашнего ПК. Деплойте Node.js, Python или Docker с root, предсказуемой RAM и запасом CPU для music-, mod- и ticket-ботов.",
        idealFor: "Discord-боты, вебхуки, небольшие API и фоновые воркеры.",
        highlights: [
          "Низкая цена входа",
          "Полный root / SSH",
          "pm2 / systemd",
          "IPv4 для Discord gateway",
        ],
        includes: [
          "Anti-DDoS в каждом тарифе",
          "NVMe-хранилище",
          "Переустановка ОС из панели",
          "Исходящая сеть к Discord API",
          "Поддержка по email",
        ],
      },
      {
        name: "VPS NAT",
        slug: "vps-nat",
        available: true,
        cpu: "",
        ram: "256 MB–1 GB",
        disk: "5–10 GB",
        price: "5 zł",
        summary: "Доступный VPS NAT с 20 публичными портами для лёгких сервисов и личных проектов.",
        description:
          "Компактный виртуальный сервер с 20 публичными портами для небольших приложений, тестовых сред и сервисов, которым не нужен собственный публичный IPv4-адрес.",
        idealFor: "Небольшие сервисы, тестовые среды и личные проекты.",
        highlights: [
          "Доступ к сети через NAT",
          "20 публичных портов",
          "До 1 GB RAM",
          "До 1 vCPU",
          "Диск до 10 GB",
          "Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
        includes: [
          "Root-доступ",
          "Защита от DDoS",
          "Две компактные конфигурации",
          "ОС: Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
      },
            {
        name: "VPS KVM · Германия",
        slug: "vps-kvm-de",
        available: true,
        cpu: "AMD EPYC",
        ram: "8–96 GB",
        disk: "75–500 GB SSD",
        price: "€5.50",
        summary: "Выделенный KVM VPS во Франкфурте - публичный IPv4, 1 Gbit/s, anti-DDoS.",
        description:
          "Розничные цены 1:1 с upstream. Полный root, публичный IPv4 и фильтрация в каждом тарифе.",
        idealFor: "Продакшен-приложения, панели и бэкенды в DE.",
        highlights: [
          "Полный root-доступ",
          "Публичный IPv4",
          "Порт 1 Gbit/s",
          "Anti-DDoS PletX",
        ],
        includes: [
          "Изоляция KVM",
          "SSD-диск",
          "SSO в панель провайдера",
          "Управление питанием в AlfaHost",
        ],
      },
      {
        name: "VPS KVM · Нидерланды",
        slug: "vps-kvm-nl",
        available: true,
        cpu: "Intel i9",
        ram: "4–64 GB",
        disk: "75–400 GB SSD",
        price: "€3.99",
        summary: "Выделенный KVM VPS в Нидерландах - публичный IPv4, 1 Gbit/s.",
        description:
          "Розничные цены 1:1 с upstream. Полный root и публичный IPv4.",
        idealFor: "Сервисы, чувствительные к задержке, в NL.",
        highlights: [
          "Полный root-доступ",
          "Публичный IPv4",
          "Порт 1 Gbit/s",
          "Хосты Intel i9",
        ],
        includes: [
          "Изоляция KVM",
          "SSD-диск",
          "SSO в панель провайдера",
          "Управление питанием в AlfaHost",
        ],
      },
      {
        name: "Palworld",
        slug: "palworld",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "52 zł",
        summary: "Слоты Palworld с запасом RAM под загруженные мультиплеерные миры.",
        description:
          "Миры Palworld растут быстро, игроки, базы и палы съедают память. Мы подбираем ноды под плавный мультиплеер, быстрые сейвы и защиту, которая держит мир доступным в пик.",
        idealFor: "Серверы с друзьями, комьюнити и публичные хосты Palworld.",
        highlights: [
          "Тарифы с упором на RAM",
          "Быстрый save/load мира на NVMe",
          "Простой рестарт и доступ к конфигу",
          "Постоянная фильтрация DDoS",
        ],
        includes: [
          "Anti-DDoS в каждом тарифе",
          "Опция автобэкапов",
          "Консоль и файловый менеджер",
          "EU-маршруты с низкой задержкой",
          "Удобная раскладка под моды/конфиги",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Нужна помощь?",
    titleBefore: "Часто",
    titleAccent: "задаваемые вопросы",
    lead: "Короткие ответы на то, что спрашивают перед заказом.",
    items: [
      {
        q: "Anti-DDoS бесплатен?",
        a: "Да. Каждый тариф включает многоуровневую защиту с первого дня, без платы за активацию и платных аддонов.",
      },
      {
        q: "Как быстро можно задеплоить?",
        a: "Большинство игровых образов и шаблонов VPS готовы за секунды после оплаты.",
      },
      {
        q: "Где находятся серверы?",
        a: "Игровые серверы и NAT VPS работают в Варшаве, Польша. KVM VPS доступны во Франкфурте, Германия, и в Нидерландах. Выделенные серверы находятся в ЕС.",
      },
    ],
  },
  footer: {
    about:
      "AlfaHost предоставляет игровой хостинг и VPS с anti-DDoS в каждом тарифе.",
    products: "Продукты",
    company: "Компания",
    legal: "Правовая информация",
    gameServers: "Игровые серверы",
    vps: "VPS",
    antiddos: "Anti-DDoS",
    why: "Почему AlfaHost",
    faq: "FAQ",
    docs: "Документация",
    contact: "Контакты",
    discord: "Discord",
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
    cookies: "Политика cookie",
    rights: "Все права защищены.",
  },
  legal: {
    updated: "Последнее обновление",
  },
  cookies: {
    title: "Cookie и конфиденциальность",
    body: "Мы используем необходимые технологии для безопасной работы сайта (предпочтения и captcha). Маркетинговые трекеры не применяются.",
    accept: "Понятно",
    policyLink: "Политика cookie",
    privacyLink: "Политика конфиденциальности",
  },
  launch: {
    notice:
      "Заказы и панель клиента пока недоступны. Платформа готовится к запуску.",
    moreInfo: "Статус услуги",
    promo: {
      badge: "Стартовое предложение",
      title: "Скидка 15% на первый заказ",
      body: "Зарегистрируйтесь в списке ожидания до запуска платформы и получите льготную ставку на первую покупку. Подробности акции придут на вашу почту в день старта.",
      cta: "Записаться в список",
    },
  },
  comingSoon: {
    metaTitle: "Доступность услуг | AlfaHost",
    metaDescription:
      "Информация о доступности услуг AlfaHost и графике запуска платформы.",
    eyebrow: "Доступность услуг",
    title: "Подготовка платформы к запуску",
    lead: "Услуги хостинга пока недоступны для заказа. Опубликованные тарифы носят информационный характер; продажи и панель клиента будут открыты с официальным запуском.",
    body: "Мы завершаем работу над инфраструктурой, биллингом и панелью клиента. По вопросам до запуска обращайтесь в службу поддержки.",
    points: [
      "Опубликованные цены ориентировочны и могут измениться до запуска",
      "Оформление заказов и доступ к панели клиента временно недоступны",
      "Участники списка ожидания получат скидку 15% на первый заказ после запуска",
    ],
    waitlist: {
      title: "Регистрация в списке ожидания",
      lead: "Укажите адрес электронной почты, чтобы получить скидку 15% на первый заказ после запуска платформы.",
      emailLabel: "Адрес электронной почты",
      emailPlaceholder: "you@example.com",
      submit: "Записаться в список",
      success: "Спасибо. Подтверждение отправлено на указанный адрес.",
      duplicate:
        "Этот адрес уже зарегистрирован. По вопросам: support@alfahost.eu.",
      error:
        "Регистрация не удалась. Попробуйте снова или обратитесь в support@alfahost.eu.",
      captchaError: "Пройдите проверку безопасности.",
      emailError:
        "Укажите корректный адрес электронной почты (например, имя@example.com).",
      consentLabel:
        "Я согласен(на) на обработку адреса электронной почты для регистрации в списке ожидания и уведомлений о запуске в соответствии с Политикой конфиденциальности.",
      consentError: "Чтобы продолжить, примите уведомление о конфиденциальности.",
    },
    contactLabel: "Связаться с поддержкой",
    backHome: "На главную страницу",
    viewOffer: "Смотреть тарифы",
    secondaryNavLabel: "Дополнительные ссылки",
  },
};

const uk: Dictionary = {
  meta: {
    title: "AlfaHost - VPS, ігрові сервери та Anti-DDoS",
    description:
      "Швидкі VPS та ігрові сервери із захистом від DDoS у вартості.",
  },
  nav: {
    home: "Головна",
    why: "Чому ми",
    services: "Послуги",
    antiddos: "Anti-DDoS",
    offer: "Пропозиція",
    faq: "FAQ",
    contact: "Контакти",
    panel: "Панель клієнта",
    openMenu: "Відкрити меню",
    closeMenu: "Закрити меню",
    language: "Мова",
    currency: "Валюта",
  },
  hero: {
    lede: "Ігрові сервери та NAT VPS у Польщі. KVM VPS у Німеччині та Нідерландах, з anti-DDoS у вартості.",
    ctaOffer: "Переглянути пропозицію",
    ctaContact: "Контакти",
    positivesLabel: "Чому нас обирають",
    positives: [
      {
        title: "99.9% Uptime",
        copy: "Стабільні вузли та резервні канали, щоб ваші сервіси завжди були доступні.",
      },
      {
        title: "Anti-DDoS",
        copy: "Фільтрація завжди увімкнена в кожному тарифі, без доплат і несподіванок.",
      },
      {
        title: "Висока продуктивність",
        copy: "Сучасні CPU, NVMe та чиста маршрутизація в ЄС для низьких затримок.",
      },
    ],
    phrases: [
      "Потужність для ваших проєктів.",
      "Вузли, готові до гри.",
      "Захист від DDoS у вартості.",
    ],
  },
  services: {
    eyebrow: "Що ми пропонуємо",
    title: "Наші послуги",
    lead: "Ігрові сервери та VPS, із захистом у кожному тарифі.",
    learnMore: "Переглянути тарифи",
    items: [
      {
        title: "Ігрові сервери",
        desc: "Понад 100 шаблонів ігрових серверів, зокрема Minecraft, Rust, Palworld і Discord-боти, з миттєвим запуском і anti-DDoS у вартості.",
        points: [
          "Миттєвий запуск",
          "Anti-DDoS у вартості",
          "Моди та образи в один клік",
          "Безкоштовний піддомен",
        ],
      },
      {
        title: "VPS-хостинг",
        desc: "KVM VPS з NVMe, повним root-доступом і передбачуваною продуктивністю.",
        points: [
          "Повний root / admin доступ",
          "NVMe SSD",
          "Миттєве встановлення ОС",
          "Фільтрація DDoS у кожному тарифі",
        ],
      },
    ],
  },
  advisor: {
    eyebrow: "Підбір тарифу",
    titleBefore: "Знайдіть правильну",
    titleAccent: "точку старту",
    lead: "Розкажіть, що ви будуєте, і ми підкажемо послугу AlfaHost, створену саме для цього.",
    prompt: "Що ви запускаєте?",
    recommendation: "Рекомендовано для вас",
    explore: "Переглянути тарифи",
    includedTitle: "Входить у кожен тариф",
    included: ["Постійна фільтрація Anti-DDoS", "Підтримка від людей, коли вона потрібна", "Інфраструктура в ЄС"],
    stepsTitle: "Від ідеї до запуску",
    steps: [
      { value: "01", title: "Оберіть задачу", copy: "Почніть із послуги, яка відповідає вашому сценарію." },
      { value: "02", title: "Оберіть конфігурацію", copy: "Порівняйте актуальні пакети, локації та доступні ресурси." },
      { value: "03", title: "Запускайтеся впевнено", copy: "Виведіть свій світ, застосунок чи проєкт онлайн із захистом у вартості." },
    ],
    choices: [
      {
        shortLabel: "Гра з друзями",
        title: "Хостинг ігрових серверів",
        copy: "Для світів Minecraft, вайпів Rust, сесій Palworld і Discord-ботів, яким потрібні швидкі вузли з низькою затримкою.",
        location: "Варшава, Польща",
        highlights: ["Швидкий запуск ігор", "Моди та образи в кілька кліків", "Anti-DDoS для трафіку гравців"],
        href: "game-servers",
      },
      {
        shortLabel: "Розробка та експерименти",
        title: "NAT VPS",
        copy: "Для dev-середовищ, невеликих сервісів, ботів і homelab-проєктів, де головне - гнучкий Linux-сервер.",
        location: "Варшава, Польща",
        highlights: ["Повний root-доступ", "20 публічних портів", "Гнучкі CPU, RAM і диск"],
        href: "nat-vps",
      },
      {
        shortLabel: "Запуск застосунку",
        title: "KVM VPS",
        copy: "Для сайтів, API, CI-раннерів і приватних сервісів, яким потрібен окремий віртуальний сервер і публічна IPv4.",
        location: "Польща, Німеччина або Нідерланди",
        highlights: ["Віртуалізація KVM", "Публічна IPv4 та SSD", "Root-доступ для вашого стеку"],
        href: "vps",
      },
    ],
  },
  protection: {
    eyebrow: "Захист PletX",
    title: "Як PletX захищає ваші сервери у Варшаві",
    lead: "Весь атакувальний трафік фільтрується ще до ваших вузлів, тож ігрові сервери у Варшаві залишаються онлайн під час DDoS.",
    card1Title: "Фільтрація до того, як трафік дійде до вузлів",
    card1Body:
      "Атаки потрапляють у точку PletX, очищаються там, і лише чистий трафік надходить на ваші сервери у Варшаві.",
    stat1Value: "10+ Tbps",
    stat1Label: "потужність фільтрації",
    stat2Value: "Always-on",
    stat2Label: "увімкнено за замовчуванням",
    card2Title: "Що це дає вашим серверам",
    points: [
      "Трафік гравців доходить до вузлів у Варшаві навіть під час атаки",
      "Власні правила для ігрових портів без ручного налаштування з вашого боку",
      "Без втрат пакетів - гравці залишаються на зв’язку",
      "Створено для ігрового трафіку, готово за кілька годин",
    ],
  },
  why: {
    eyebrow: "Познайомтеся з нами",
    titleBefore: "Чому",
    titleBrand: "AlfaHost",
    lead: "Хостинг із захистом у кожному тарифі, без прихованих плат за підключення.",
    items: [
      {
        value: "Вузли в ЄС",
        title: "Маршрутизація з низькою затримкою",
        copy: "Обладнання розміщене для Центральної та Східної Європи з чистими пірингами.",
      },
      {
        value: "10+ Tbps",
        title: "DDoS без простоїв",
        copy: "Фільтрація увімкнена за замовчуванням, тож вайпи та запуски залишаються онлайн.",
      },
      {
        value: "Ryzen / Intel",
        title: "Сучасне обладнання",
        copy: "CPU з високою частотою, пам’ять ECC і диски NVMe для реальних навантажень.",
      },
      {
        value: "Atman",
        title: "Дата-центр Tier III+ у Варшаві",
        copy: "Наші польські ігрові вузли та NAT VPS працюють в Atman Warsaw. KVM VPS доступні в Німеччині та Нідерландах.",
      },
    ],
  },
  offer: {
    eyebrow: "Каталог",
    title: "Наша пропозиція",
    lead: "Приклади конфігурацій з нашого каталогу хостингу.",
    from: "Від",
    perMonth: "/міс.",
    available: "Доступно",
    unavailable: "Наразі недоступно",
    goToOffer: "До пропозиції",
    orderSubject: "Замовлення",
    backToOffer: "Назад до пропозиції",
    orderNow: "Замовити",
    hardwareTitle: "Обладнання",
    idealForLabel: "Ідеально для",
    highlightsTitle: "Головне",
    includesTitle: "Що входить",
    otherOffers: "Інші пропозиції",
    cpu: "CPU",
    ram: "RAM",
    disk: "Диск",
    backups: "Бекапи",
    databases: "Бази даних",
    ports: "Додаткові порти",
    publicPorts: "Публічні порти",
    players: "Ліміт гравців",
    antiddos: "Anti-DDoS",
    buyPackage: "Замовити пакет",
    loadingOffer: "Завантаження пропозиції…",
    catalog: {
      searchLabel: "Пошук ігрових серверів",
      searchPlaceholder: "Пошук за назвою гри",
      productSearchLabel: "Пошук продуктів",
      productSearchPlaceholder: "Пошук за назвою продукту",
      results: "Показано {shown} з {total} ігор",
      productResults: "Показано {shown} з {total} продуктів",
      noResults: "Немає продуктів за цим запитом.",
      filtersLabel: "Фільтр за категорією",
      filters: {
        all: "Усі",
        popular: "Популярні",
        survival: "Виживання",
        shooter: "Шутери",
        sandbox: "Пісочниці",
        simulation: "Симулятори",
        other: "Інші",
        vps: "VPS",
        apps: "Застосунки",
        dedicated: "Виділені",
      },
    },
    plans: [
      {
        name: "Minecraft",
        slug: "minecraft",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "17 zł",
        summary: "Швидкі вузли Minecraft з миттєвим запуском і anti-DDoS у вартості.",
        description:
          "Запускайте Vanilla, Paper, Purpur, Fabric або модпаки на Ryzen з високою частотою. Виділяйте RAM під кількість гравців, встановлюйте плагіни в кілька кліків і тримайте світ онлайн під атакою завдяки постійній фільтрації.",
        idealFor: "Виживання, мініігри, SMP-спільноти та модовані сервери.",
        highlights: [
          "Миттєвий запуск після оплати",
          "Моди, плагіни та образи в один клік",
          "Безкоштовний піддомен",
          "Повний доступ до консолі та файлів",
        ],
        includes: [
          "Anti-DDoS у кожному тарифі",
          "Розклад автоматичних бекапів",
          "Перемикач версій Java",
          "Доступ до панелі 24/7",
          "Маршрутизація в ЄС з низькою затримкою",
        ],
      },
      {
        name: "Rust",
        slug: "rust",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "39 zł",
        summary: "Стабільний хостинг Rust, налаштований для вайпів і великої кількості гравців.",
        description:
          "Rust потребує сильної однопотокової продуктивності та чистої мережі. Наші вузли налаштовані для плагінів Oxide, власних мап і піків у день вайпу, а фільтрація завжди увімкнена.",
        idealFor: "Публічні вайп-сервери, кланові сервери та проєкти з власними мапами.",
        highlights: [
          "Ryzen з високою частотою для мап з великою кількістю об’єктів",
          "Готово для Oxide / uMod",
          "Швидкий NVMe для мап і креслень",
          "Захист від DDoS під час вайпів",
        ],
        includes: [
          "Anti-DDoS у кожному тарифі",
          "Заплановані рестарти та помічники вайпу",
          "Доступ FTP / SFTP",
          "Консоль у реальному часі",
          "Пірингові маршрути в ЄС",
        ],
      },
      {
        name: "Discord Bot",
        slug: "discord",
        available: true,
        cpu: "",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "9 zł",
        summary: "Завжди увімкнені ресурси для Discord-ботів і невеликих застосунків Node/Python.",
        description:
          "Тримайте ботів онлайн без домашнього ПК. Запускайте Node.js, Python або Docker з root-доступом, передбачуваною RAM і запасом CPU для музичних, модераційних і тикет-ботів.",
        idealFor: "Discord-боти, вебхуки, невеликі API та фонові задачі.",
        highlights: [
          "Низька щомісячна ціна",
          "Повний root / SSH доступ",
          "Менеджери процесів (pm2 / systemd)",
          "IPv4 для шлюзів Discord",
        ],
        includes: [
          "Anti-DDoS у кожному тарифі",
          "NVMe-диск",
          "Перевстановлення ОС з панелі",
          "Вихідна мережа для API Discord",
          "Підтримка поштою",
        ],
      },
      {
        name: "VPS NAT",
        slug: "vps-nat",
        available: true,
        cpu: "",
        ram: "256 MB–1 GB",
        disk: "5–10 GB",
        price: "5 zł",
        summary: "Доступний NAT VPS з 20 публічними портами для легких сервісів і приватних проєктів.",
        description:
          "Компактний віртуальний сервер з 20 публічними портами для невеликих застосунків, тестових середовищ і сервісів, яким не потрібна окрема публічна IPv4.",
        idealFor: "Невеликі сервіси, середовища розробки та приватні проєкти.",
        highlights: [
          "Доступ до мережі через NAT",
          "20 публічних портів",
          "До 1 GB RAM",
          "До 1 vCPU",
          "Диск до 10 GB",
          "Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
        includes: [
          "Root-доступ",
          "Захист Anti-DDoS",
          "Дві компактні конфігурації",
          "ОС: Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
      },
      {
        name: "VPS KVM · Німеччина",
        slug: "vps-kvm-de",
        available: true,
        cpu: "AMD EPYC",
        ram: "8–96 GB",
        disk: "75–500 GB SSD",
        price: "€5.50",
        summary: "Окремий KVM VPS у Франкфурті - публічна IPv4, 1 Gbit/s, anti-DDoS.",
        description:
          "Роздрібні ціни з каталогу постачальника. Повний root, публічна IPv4 і фільтрація в кожному тарифі.",
        idealFor: "Продакшн-застосунки, панелі та бекенди в DE.",
        highlights: [
          "Повний root-доступ",
          "Публічна IPv4",
          "Порт 1 Gbit/s",
          "Anti-DDoS PletX",
        ],
        includes: [
          "Ізоляція KVM",
          "SSD-диск",
          "SSO до панелі постачальника",
          "Керування живленням в AlfaHost",
        ],
      },
      {
        name: "VPS KVM · Нідерланди",
        slug: "vps-kvm-nl",
        available: true,
        cpu: "Intel i9",
        ram: "4–64 GB",
        disk: "75–400 GB SSD",
        price: "€3.99",
        summary: "Окремий KVM VPS у Нідерландах - публічна IPv4, 1 Gbit/s.",
        description:
          "Роздрібні ціни з каталогу постачальника. Повний root і публічна IPv4.",
        idealFor: "Застосунки та сервіси в NL, чутливі до затримок.",
        highlights: [
          "Повний root-доступ",
          "Публічна IPv4",
          "Порт 1 Gbit/s",
          "Хости Intel i9",
        ],
        includes: [
          "Ізоляція KVM",
          "SSD-диск",
          "SSO до панелі постачальника",
          "Керування живленням в AlfaHost",
        ],
      },
      {
        name: "Palworld",
        slug: "palworld",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "52 zł",
        summary: "Окремі слоти Palworld із запасом RAM для активних мультиплеєрних світів.",
        description:
          "Світи Palworld швидко ростуть: гравці, бази й пали з’їдають пам’ять. Ми підбираємо вузли для плавних сесій, швидких збережень і захисту, що тримає світ доступним у пікові години.",
        idealFor: "Сервери для друзів, світи спільнот і публічні сервери Palworld.",
        highlights: [
          "Тарифи з акцентом на RAM для великих світів",
          "Швидке збереження / завантаження на NVMe",
          "Простий рестарт і доступ до конфігурації",
          "Постійна фільтрація DDoS",
        ],
        includes: [
          "Anti-DDoS у кожному тарифі",
          "Опція автоматичних бекапів",
          "Консоль і файловий менеджер",
          "Маршрутизація в ЄС з низькою затримкою",
          "Зручна структура для модів і конфігів",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Потрібна допомога?",
    titleBefore: "Часті",
    titleAccent: "запитання",
    lead: "Короткі відповіді на те, що питають перед замовленням.",
    items: [
      {
        q: "Чи безкоштовний anti-DDoS?",
        a: "Так. Кожен тариф має багаторівневий захист з першого дня, без плати за підключення і без платних доповнень.",
      },
      {
        q: "Як швидко запускається сервер?",
        a: "Більшість ігрових образів і шаблонів VPS готові за лічені секунди після зарахування оплати.",
      },
      {
        q: "Де розташовані сервери?",
        a: "Ігрові сервери та NAT VPS працюють у Варшаві, Польща. KVM VPS доступні у Франкфурті (Німеччина) та в Нідерландах. Виділені сервери розташовані в ЄС.",
      },
    ],
  },
  footer: {
    about:
      "AlfaHost надає преміальний ігровий хостинг і VPS з anti-DDoS у кожному тарифі.",
    products: "Продукти",
    company: "Компанія",
    legal: "Правова інформація",
    gameServers: "Ігрові сервери",
    vps: "VPS",
    antiddos: "Anti-DDoS",
    why: "Чому AlfaHost",
    faq: "FAQ",
    docs: "Документація",
    contact: "Контакти",
    discord: "Discord",
    privacy: "Політика конфіденційності",
    terms: "Умови користування",
    cookies: "Політика cookie",
    rights: "Усі права захищено.",
  },
  legal: {
    updated: "Оновлено",
  },
  cookies: {
    title: "Cookie та конфіденційність",
    body: "Ми використовуємо необхідні технології для безпечної роботи сайту (зокрема налаштування та captcha). Маркетингові трекери не використовуються.",
    accept: "Зрозуміло",
    policyLink: "Політика cookie",
    privacyLink: "Політика конфіденційності",
  },
  launch: {
    notice:
      "Замовлення та панель клієнта ще недоступні. Платформа готується до запуску.",
    moreInfo: "Статус сервісів",
    promo: {
      badge: "Пропозиція до запуску",
      title: "-15% на перше замовлення",
      body: "Зареєструйтеся в списку очікування до запуску й отримайте пільгову ціну на першу покупку. Деталі акції надішлемо на пошту під час запуску.",
      cta: "Приєднатися до списку",
    },
  },
  comingSoon: {
    metaTitle: "Доступність сервісів | AlfaHost",
    metaDescription:
      "Інформація про доступність сервісів AlfaHost і графік запуску платформи.",
    eyebrow: "Доступність сервісів",
    title: "Готуємо запуск платформи",
    lead: "Наші послуги хостингу ще недоступні для покупки. Опублікована пропозиція має довідковий характер; продажі та панель клієнта з’являться з офіційним запуском.",
    body: "Ми завершуємо інфраструктуру, білінг і панель клієнта. З питаннями до запуску звертайтеся до нашої підтримки.",
    points: [
      "Опубліковані ціни орієнтовні й можуть змінитися до запуску",
      "Оформлення замовлень і доступ до панелі клієнта наразі недоступні",
      "Ранні учасники отримають знижку 15% на перше замовлення під час запуску",
    ],
    waitlist: {
      title: "Реєстрація раннього доступу",
      lead: "Залиште адресу e-mail, щоб отримати знижку 15% на перше замовлення після запуску платформи.",
      emailLabel: "Адреса e-mail",
      emailPlaceholder: "you@example.com",
      submit: "Приєднатися до списку",
      success:
        "Дякуємо. Лист-підтвердження надіслано на вашу пошту.",
      duplicate:
        "Ця адреса вже зареєстрована. Якщо потрібна допомога, напишіть на support@alfahost.eu.",
      error:
        "Не вдалося завершити реєстрацію. Спробуйте ще раз або напишіть на support@alfahost.eu.",
      captchaError: "Пройдіть перевірку безпеки.",
      emailError:
        "Введіть коректну адресу e-mail (наприклад, name@example.com).",
      consentLabel:
        "Я погоджуюся на обробку моєї адреси e-mail для реєстрації в списку очікування та повідомлень про запуск, як описано в Політиці конфіденційності.",
      consentError: "Прийміть повідомлення про конфіденційність, щоб продовжити.",
    },
    contactLabel: "Зв’язатися з підтримкою",
    backHome: "На головну",
    viewOffer: "Переглянути пропозицію",
    secondaryNavLabel: "Додаткові посилання",
  },
};

const fr: Dictionary = {
  meta: {
    title: "AlfaHost - VPS, serveurs de jeu et Anti-DDoS",
    description:
      "VPS et serveurs de jeu rapides avec protection DDoS incluse.",
  },
  nav: {
    home: "Accueil",
    why: "Pourquoi nous",
    services: "Services",
    antiddos: "Anti-DDoS",
    offer: "Offre",
    faq: "FAQ",
    contact: "Contact",
    panel: "Espace client",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
    currency: "Devise",
  },
  hero: {
    lede: "Serveurs de jeu et VPS NAT en Pologne. VPS KVM en Allemagne et aux Pays-Bas, anti-DDoS inclus.",
    ctaOffer: "Voir l’offre",
    ctaContact: "Contact",
    positivesLabel: "Pourquoi ils nous choisissent",
    positives: [
      {
        title: "99.9% Uptime",
        copy: "Nœuds stables et liens redondants pour que vos services restent accessibles.",
      },
      {
        title: "Anti-DDoS",
        copy: "Filtrage toujours actif sur chaque offre, sans supplément ni mauvaise surprise.",
      },
      {
        title: "Hautes performances",
        copy: "CPU récents, stockage NVMe et routage européen propre pour une faible latence.",
      },
    ],
    phrases: [
      "La puissance pour vos projets.",
      "Des nœuds prêts pour le jeu.",
      "Protection DDoS incluse.",
    ],
  },
  services: {
    eyebrow: "Ce que nous proposons",
    title: "Nos services",
    lead: "Serveurs de jeu et VPS, avec protection dans chaque offre.",
    learnMore: "Voir les offres",
    items: [
      {
        title: "Serveurs de jeu",
        desc: "Plus de 100 modèles de serveurs de jeu, dont Minecraft, Rust, Palworld et les bots Discord, avec déploiement instantané et anti-DDoS inclus.",
        points: [
          "Mise en service instantanée",
          "Anti-DDoS inclus",
          "Mods et images en un clic",
          "Sous-domaine gratuit en option",
        ],
      },
      {
        title: "Hébergement VPS",
        desc: "VPS KVM avec stockage NVMe, accès root complet et performances prévisibles.",
        points: [
          "Accès root / admin complet",
          "Stockage NVMe SSD",
          "Installation instantanée de l’OS",
          "Filtrage DDoS sur chaque offre",
        ],
      },
    ],
  },
  advisor: {
    eyebrow: "Choix de l’offre",
    titleBefore: "Trouvez le bon",
    titleAccent: "point de départ",
    lead: "Dites-nous ce que vous construisez et nous vous orienterons vers le service AlfaHost conçu pour cela.",
    prompt: "Que faites-vous tourner ?",
    recommendation: "Recommandé pour vous",
    explore: "Voir les offres",
    includedTitle: "Inclus dans chaque offre",
    included: ["Filtrage Anti-DDoS permanent", "Un support humain quand vous en avez besoin", "Infrastructure dans l’UE"],
    stepsTitle: "De l’idée à la mise en ligne",
    steps: [
      { value: "01", title: "Choisissez votre usage", copy: "Commencez par le service qui correspond à votre utilisation." },
      { value: "02", title: "Choisissez une configuration", copy: "Comparez les packs, les localisations et les ressources disponibles en direct." },
      { value: "03", title: "Déployez sereinement", copy: "Mettez en ligne votre monde, votre application ou votre projet, protection incluse." },
    ],
    choices: [
      {
        shortLabel: "Jouer entre amis",
        title: "Hébergement de serveurs de jeu",
        copy: "Pour les mondes Minecraft, les wipes Rust, les sessions Palworld et les bots Discord qui ont besoin de nœuds à faible latence.",
        location: "Varsovie, Pologne",
        highlights: ["Déploiement rapide des jeux", "Mods et images en quelques clics", "Anti-DDoS pour le trafic des joueurs"],
        href: "game-servers",
      },
      {
        shortLabel: "Développer et tester",
        title: "VPS NAT",
        copy: "Pour les environnements de dev, petits services, bots et projets homelab où un serveur Linux flexible est la priorité.",
        location: "Varsovie, Pologne",
        highlights: ["Accès root complet", "20 ports publics", "CPU, RAM et stockage flexibles"],
        href: "nat-vps",
      },
      {
        shortLabel: "Héberger une application",
        title: "VPS KVM",
        copy: "Pour les sites, API, runners CI et services privés qui profitent d’un serveur virtuel dédié et d’une IPv4 publique.",
        location: "Pologne, Allemagne ou Pays-Bas",
        highlights: ["Virtualisation KVM", "IPv4 publique et stockage SSD", "Accès root pour votre stack"],
        href: "vps",
      },
    ],
  },
  protection: {
    eyebrow: "Protection PletX",
    title: "Comment PletX protège vos serveurs à Varsovie",
    lead: "Tout le trafic d’attaque est filtré avant d’atteindre vos nœuds, vos serveurs de jeu à Varsovie restent donc en ligne pendant un DDoS.",
    card1Title: "Filtrage avant que le trafic n’atteigne vos nœuds",
    card1Body:
      "Les attaques arrivent sur le point PletX, y sont nettoyées, et seul le trafic propre est acheminé vers vos serveurs à Varsovie, en Pologne.",
    stat1Value: "10+ Tbps",
    stat1Label: "capacité de filtrage",
    stat2Value: "Always-on",
    stat2Label: "actif par défaut",
    card2Title: "Ce que cela change pour vos serveurs",
    points: [
      "Le trafic des joueurs continue d’arriver sur vos nœuds de Varsovie, même pendant une attaque",
      "Règles sur mesure pour vos ports de jeu, sans configuration de votre côté",
      "Pas de perte de paquets, les joueurs restent connectés",
      "Conçu pour le trafic de jeu, prêt en quelques heures",
    ],
  },
  why: {
    eyebrow: "Faisons connaissance",
    titleBefore: "Pourquoi",
    titleBrand: "AlfaHost",
    lead: "Un hébergement protégé sur chaque offre, sans frais d’activation cachés.",
    items: [
      {
        value: "Nœuds UE",
        title: "Routage à faible latence",
        copy: "Matériel placé pour l’Europe centrale et orientale, avec des peerings propres.",
      },
      {
        value: "10+ Tbps",
        title: "DDoS sans interruption",
        copy: "Le filtrage reste actif par défaut, les soirs de wipe et les lancements restent en ligne.",
      },
      {
        value: "Ryzen / Intel",
        title: "Matériel moderne",
        copy: "CPU à haute fréquence, mémoire ECC et disques NVMe, pensés pour de vraies charges.",
      },
      {
        value: "Atman",
        title: "Datacenter Tier III+ à Varsovie",
        copy: "Nos nœuds de jeu et VPS NAT polonais tournent chez Atman Varsovie. Le VPS KVM est disponible en Allemagne et aux Pays-Bas.",
      },
    ],
  },
  offer: {
    eyebrow: "Parcourir le catalogue",
    title: "Notre offre",
    lead: "Exemples de configurations de notre catalogue d’hébergement.",
    from: "Dès",
    perMonth: "/mois",
    available: "Disponible",
    unavailable: "Actuellement indisponible",
    goToOffer: "Voir l’offre",
    orderSubject: "Commande",
    backToOffer: "Retour à l’offre",
    orderNow: "Commander",
    hardwareTitle: "Matériel",
    idealForLabel: "Idéal pour",
    highlightsTitle: "Points clés",
    includesTitle: "Ce qui est inclus",
    otherOffers: "Autres offres",
    cpu: "CPU",
    ram: "RAM",
    disk: "Disque",
    backups: "Sauvegardes",
    databases: "Bases de données",
    ports: "Ports supplémentaires",
    publicPorts: "Ports publics",
    players: "Limite de joueurs",
    antiddos: "Anti-DDoS",
    buyPackage: "Commander ce pack",
    loadingOffer: "Chargement de l’offre…",
    catalog: {
      searchLabel: "Rechercher un serveur de jeu",
      searchPlaceholder: "Rechercher par nom de jeu",
      productSearchLabel: "Rechercher un produit",
      productSearchPlaceholder: "Rechercher par nom de produit",
      results: "{shown} jeux affichés sur {total}",
      productResults: "{shown} produits affichés sur {total}",
      noResults: "Aucun produit ne correspond à cette recherche.",
      filtersLabel: "Filtrer par catégorie",
      filters: {
        all: "Tous",
        popular: "Populaires",
        survival: "Survie",
        shooter: "Tir",
        sandbox: "Bac à sable",
        simulation: "Simulation",
        other: "Autres",
        vps: "VPS",
        apps: "Applications",
        dedicated: "Dédiés",
      },
    },
    plans: [
      {
        name: "Minecraft",
        slug: "minecraft",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "17 zł",
        summary: "Nœuds Minecraft rapides, déploiement instantané et anti-DDoS inclus.",
        description:
          "Lancez Vanilla, Paper, Purpur, Fabric ou des modpacks sur des Ryzen à haute fréquence. Ajustez la RAM au nombre de joueurs, installez des plugins en quelques clics et gardez votre monde en ligne sous attaque grâce au filtrage permanent.",
        idealFor: "Survie, mini-jeux, communautés SMP et serveurs moddés.",
        highlights: [
          "Mise en service instantanée après paiement",
          "Mods, plugins et images en un clic",
          "Sous-domaine gratuit en option",
          "Accès complet à la console et aux fichiers",
        ],
        includes: [
          "Anti-DDoS sur chaque offre",
          "Sauvegardes automatiques planifiées",
          "Choix de la version de Java",
          "Accès au panel 24h/24",
          "Routage UE à faible latence",
        ],
      },
      {
        name: "Rust",
        slug: "rust",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "39 zł",
        summary: "Hébergement Rust stable, optimisé pour les soirs de wipe et les gros serveurs.",
        description:
          "Rust demande de fortes performances mono-cœur et un réseau propre. Nos nœuds sont réglés pour les plugins Oxide, les cartes personnalisées et les pics du jour de wipe, avec un filtrage toujours actif.",
        idealFor: "Serveurs publics à wipe, serveurs de clan et cartes personnalisées.",
        highlights: [
          "Ryzen haute fréquence pour les cartes chargées",
          "Compatible Oxide / uMod",
          "NVMe rapide pour les cartes et les plans",
          "Protection DDoS pendant les wipes",
        ],
        includes: [
          "Anti-DDoS sur chaque offre",
          "Redémarrages planifiés et aides au wipe",
          "Accès FTP / SFTP",
          "Console en direct",
          "Peerings européens",
        ],
      },
      {
        name: "Discord Bot",
        slug: "discord",
        available: true,
        cpu: "",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "9 zł",
        summary: "Ressources toujours actives pour bots Discord et petites applications Node/Python.",
        description:
          "Gardez vos bots en ligne sans laisser tourner un PC à la maison. Déployez Node.js, Python ou Docker avec accès root, une RAM prévisible et assez de CPU pour les bots de musique, de modération et de tickets.",
        idealFor: "Bots Discord, webhooks, petites API et tâches de fond.",
        highlights: [
          "Petit prix mensuel",
          "Accès root / SSH complet",
          "Gestionnaires de processus (pm2 / systemd)",
          "IPv4 prête pour les passerelles Discord",
        ],
        includes: [
          "Anti-DDoS sur chaque offre",
          "Stockage NVMe",
          "Réinstallation de l’OS depuis le panel",
          "Réseau sortant pour les API Discord",
          "Support par e-mail",
        ],
      },
      {
        name: "VPS NAT",
        slug: "vps-nat",
        available: true,
        cpu: "",
        ram: "256 MB–1 GB",
        disk: "5–10 GB",
        price: "5 zł",
        summary: "VPS NAT abordable avec 20 ports publics pour services légers et projets privés.",
        description:
          "Un serveur virtuel compact avec 20 ports publics pour petites applications, environnements de test et services qui n’ont pas besoin d’une IPv4 publique dédiée.",
        idealFor: "Petits services, environnements de développement et projets privés.",
        highlights: [
          "Accès réseau via NAT",
          "20 ports publics",
          "Jusqu’à 1 GB de RAM",
          "Jusqu’à 1 vCPU",
          "Stockage jusqu’à 10 GB",
          "Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
        includes: [
          "Accès root",
          "Protection Anti-DDoS",
          "Deux configurations compactes",
          "OS : Ubuntu 24.04, Ubuntu 22.04, Debian 12",
        ],
      },
      {
        name: "VPS KVM · Allemagne",
        slug: "vps-kvm-de",
        available: true,
        cpu: "AMD EPYC",
        ram: "8–96 GB",
        disk: "75–500 GB SSD",
        price: "€5.50",
        summary: "VPS KVM dédié à Francfort - IPv4 publique, 1 Gbit/s, anti-DDoS.",
        description:
          "Prix publics du catalogue fournisseur. Root complet, IPv4 publique et filtrage sur chaque offre.",
        idealFor: "Applications de production, panels et backends en Allemagne.",
        highlights: [
          "Accès root complet",
          "IPv4 publique",
          "Port 1 Gbit/s",
          "Anti-DDoS PletX",
        ],
        includes: [
          "Isolation KVM",
          "Stockage SSD",
          "SSO vers le panel fournisseur",
          "Contrôle de l’alimentation dans AlfaHost",
        ],
      },
      {
        name: "VPS KVM · Pays-Bas",
        slug: "vps-kvm-nl",
        available: true,
        cpu: "Intel i9",
        ram: "4–64 GB",
        disk: "75–400 GB SSD",
        price: "€3.99",
        summary: "VPS KVM dédié aux Pays-Bas - IPv4 publique, 1 Gbit/s.",
        description:
          "Prix publics du catalogue fournisseur. Root complet et IPv4 publique.",
        idealFor: "Applications et services sensibles à la latence aux Pays-Bas.",
        highlights: [
          "Accès root complet",
          "IPv4 publique",
          "Port 1 Gbit/s",
          "Hôtes Intel i9",
        ],
        includes: [
          "Isolation KVM",
          "Stockage SSD",
          "SSO vers le panel fournisseur",
          "Contrôle de l’alimentation dans AlfaHost",
        ],
      },
      {
        name: "Palworld",
        slug: "palworld",
        available: true,
        cpu: "Ryzen 9 5900X",
        ram: "DDR4",
        disk: "NVMe SSD",
        price: "52 zł",
        summary: "Slots Palworld dédiés avec marge de RAM pour les mondes multijoueurs animés.",
        description:
          "Les mondes Palworld grandissent vite : joueurs, bases et Pals consomment de la mémoire. Nous dimensionnons les nœuds pour des sessions fluides, des sauvegardes rapides et une protection qui garde votre monde accessible aux heures de pointe.",
        idealFor: "Serveurs entre amis, mondes communautaires et serveurs Palworld publics.",
        highlights: [
          "Offres axées sur la RAM pour les grands mondes",
          "Sauvegarde / chargement rapides sur NVMe",
          "Redémarrage et configuration simples",
          "Filtrage DDoS permanent",
        ],
        includes: [
          "Anti-DDoS sur chaque offre",
          "Sauvegardes automatiques en option",
          "Console et gestionnaire de fichiers",
          "Routage UE à faible latence",
          "Organisation pratique pour mods et configs",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Besoin d’aide ?",
    titleBefore: "Questions",
    titleAccent: "fréquentes",
    lead: "Réponses rapides aux questions posées avant de commander.",
    items: [
      {
        q: "L’anti-DDoS est-il gratuit ?",
        a: "Oui. Chaque offre inclut une protection multicouche dès le premier jour, sans frais d’activation ni option payante.",
      },
      {
        q: "En combien de temps puis-je déployer ?",
        a: "La plupart des images de jeu et des modèles VPS sont prêts quelques secondes après la validation du paiement.",
      },
      {
        q: "Où sont les serveurs ?",
        a: "Les serveurs de jeu et les VPS NAT sont à Varsovie, en Pologne. Le VPS KVM est disponible à Francfort (Allemagne) et aux Pays-Bas. Les serveurs dédiés sont situés dans l’UE.",
      },
    ],
  },
  footer: {
    about:
      "AlfaHost propose un hébergement de jeu et des VPS haut de gamme, avec anti-DDoS inclus dans chaque offre.",
    products: "Produits",
    company: "Entreprise",
    legal: "Mentions légales",
    gameServers: "Serveurs de jeu",
    vps: "VPS",
    antiddos: "Anti-DDoS",
    why: "Pourquoi AlfaHost",
    faq: "FAQ",
    docs: "Documentation",
    contact: "Contact",
    discord: "Discord",
    privacy: "Politique de confidentialité",
    terms: "Conditions d’utilisation",
    cookies: "Politique de cookies",
    rights: "Tous droits réservés.",
  },
  legal: {
    updated: "Dernière mise à jour",
  },
  cookies: {
    title: "Cookies et confidentialité",
    body: "Nous utilisons les technologies nécessaires au bon fonctionnement et à la sécurité du site (préférences et captcha compris). Aucun traceur marketing n’est utilisé.",
    accept: "Compris",
    policyLink: "Politique de cookies",
    privacyLink: "Politique de confidentialité",
  },
  launch: {
    notice:
      "Les commandes et l’espace client ne sont pas encore disponibles. La plateforme se prépare à son lancement.",
    moreInfo: "État des services",
    promo: {
      badge: "Offre de lancement",
      title: "-15 % sur votre première commande",
      body: "Inscrivez-vous sur la liste d’attente avant l’ouverture et bénéficiez d’un tarif préférentiel sur votre premier achat. Les détails vous seront envoyés par e-mail au lancement.",
      cta: "Rejoindre la liste",
    },
  },
  comingSoon: {
    metaTitle: "Disponibilité des services | AlfaHost",
    metaDescription:
      "Informations sur la disponibilité des services AlfaHost et le calendrier de lancement de la plateforme.",
    eyebrow: "Disponibilité des services",
    title: "Lancement de la plateforme en préparation",
    lead: "Nos services d’hébergement ne sont pas encore disponibles à l’achat. L’offre publiée est indicative ; la vente et l’espace client ouvriront au lancement officiel.",
    body: "Nous finalisons l’infrastructure, la facturation et l’espace client. Pour toute question avant le lancement, contactez notre support.",
    points: [
      "Les prix publiés sont indicatifs et peuvent changer avant le lancement",
      "La commande et l’accès à l’espace client sont pour l’instant indisponibles",
      "Les premiers inscrits bénéficient de 15 % de remise sur leur première commande au lancement",
    ],
    waitlist: {
      title: "Inscription en avant-première",
      lead: "Laissez votre adresse e-mail pour obtenir 15 % de remise sur votre première commande dès l’ouverture de la plateforme.",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "you@example.com",
      submit: "Rejoindre la liste",
      success:
        "Merci. Un e-mail de confirmation vous a été envoyé.",
      duplicate:
        "Cette adresse est déjà inscrite. Besoin d’aide ? Écrivez à support@alfahost.eu.",
      error:
        "L’inscription n’a pas pu aboutir. Réessayez ou écrivez à support@alfahost.eu.",
      captchaError: "Veuillez valider la vérification de sécurité.",
      emailError:
        "Saisissez une adresse e-mail valide (par ex. name@example.com).",
      consentLabel:
        "J’accepte le traitement de mon adresse e-mail pour l’inscription sur la liste d’attente et les notifications de lancement, comme décrit dans la Politique de confidentialité.",
      consentError: "Veuillez accepter la notice de confidentialité pour continuer.",
    },
    contactLabel: "Contacter le support",
    backHome: "Retour à l’accueil",
    viewOffer: "Voir l’offre",
    secondaryNavLabel: "Liens supplémentaires",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, pl, ru, uk, fr };

export const planSlugs = papiOffers.en.map((offer) => offer.slug);

/** Discord bot hosting remains part of the games catalogue despite PAPI's app category. */
export function isGameServerPlan(plan: Pick<OfferPlan, "slug" | "category">): boolean {
  return plan.category === "game" || plan.slug === "discord";
}

export function getDictionary(locale: Locale): Dictionary {
  const dictionary = dictionaries[locale];
  const range = (values: number[]) => values[0] === values[1] ? `${values[0]}` : `${values[0]}–${values[1]}`;
  const plans: OfferPlan[] = papiOffers[locale].map((offer) => {
    const editorial = dictionary.offer.plans.find((plan) => plan.slug === offer.slug);
    const kvm = ["vps-kvm-de", "vps-kvm-nl"].includes(offer.slug);
    const description = kvm ? ({
      pl: "Serwer KVM z pełnym dostępem root, publicznym adresem IPv4, dyskiem SSD i portem 1 Gbit/s.",
      en: "KVM server with full root access, a public IPv4 address, SSD storage and a 1 Gbit/s port.",
      ru: "Сервер KVM с полным root-доступом, публичным IPv4, SSD и портом 1 Гбит/с.",
      uk: "Сервер KVM з повним root-доступом, публічною IPv4, SSD і портом 1 Гбіт/с.",
      fr: "Serveur KVM avec accès root complet, IPv4 publique, stockage SSD et port 1 Gbit/s.",
    })[locale] : offer.description;
    const ram = `${range(offer.ram)} GB`;
    const disk = `${range(offer.disk)} GB${kvm ? " SSD" : ""}`;
    return {
      idealFor: offer.summary,
      highlights: [offer.cpu, ram, disk].filter(Boolean),
      includes: [ram, disk],
      ...editorial,
      name: offer.name, slug: offer.slug, available: isOfferAvailable(offer.slug, offer.available),
      category: offer.category,
      cpu: offer.cpu, ram, disk, price: offer.from.standard_formatted,
      summary: offer.summary, description,
      ...(offer.slug === "vps-nat" ? {
        highlights: ({
          pl: ["Dostęp do sieci przez NAT", "20 portów publicznych", `Do ${offer.ram[1]} GB RAM`, `Do ${offer.maxVcpu} vCPU`, `Dysk do ${offer.disk[1]} GB`],
          en: ["NAT network access", "20 public ports", `Up to ${offer.ram[1]} GB RAM`, `Up to ${offer.maxVcpu} vCPU`, `Up to ${offer.disk[1]} GB storage`],
          ru: ["Доступ к сети через NAT", "20 публичных портов", `До ${offer.ram[1]} ГБ RAM`, `До ${offer.maxVcpu} vCPU`, `Диск до ${offer.disk[1]} ГБ`],
          uk: ["Доступ до мережі через NAT", "20 публічних портів", `До ${offer.ram[1]} GB RAM`, `До ${offer.maxVcpu} vCPU`, `Диск до ${offer.disk[1]} GB`],
          fr: ["Accès réseau via NAT", "20 ports publics", `Jusqu’à ${offer.ram[1]} GB de RAM`, `Jusqu’à ${offer.maxVcpu} vCPU`, `Stockage jusqu’à ${offer.disk[1]} GB`],
        })[locale],
        includes: ({
          pl: ["Dostęp root", "Ochrona anty-DDoS", `${offer.packageCount} konfiguracji`, "Ubuntu 24.04, Ubuntu 22.04, Debian 12"],
          en: ["Root access", "Anti-DDoS protection", `${offer.packageCount} configurations`, "Ubuntu 24.04, Ubuntu 22.04, Debian 12"],
          ru: ["Root-доступ", "Защита от DDoS", `${offer.packageCount} конфигураций`, "Ubuntu 24.04, Ubuntu 22.04, Debian 12"],
          uk: ["Root-доступ", "Захист від DDoS", `${offer.packageCount} конфігурацій`, "Ubuntu 24.04, Ubuntu 22.04, Debian 12"],
          fr: ["Accès root", "Protection anti-DDoS", `${offer.packageCount} configurations`, "Ubuntu 24.04, Ubuntu 22.04, Debian 12"],
        })[locale],
      } : {}),
    };
  });
  return { ...dictionary, offer: { ...dictionary.offer, plans } };
}

export function getPlan(locale: Locale, slug: string): OfferPlan | undefined {
  return getDictionary(locale).offer.plans.find((p) => p.slug === slug);
}
