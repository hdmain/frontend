/** Catalogue grouping for game-server and full-product offer grids. */
export const gameCatalogFilters = ["all", "popular", "survival", "shooter", "sandbox", "simulation", "other"] as const;
export const fullCatalogFilters = [
  "all",
  "popular",
  "survival",
  "shooter",
  "sandbox",
  "simulation",
  "other",
  "vps",
  "apps",
  "dedicated",
] as const;

export type GameCatalogFilter = (typeof gameCatalogFilters)[number];
export type FullCatalogFilter = (typeof fullCatalogFilters)[number];
export type CatalogFilter = FullCatalogFilter;

/**
 * Primary catalogue filter for each slug.
 * Very niche / obscure game titles are filed under "other".
 */
const catalogFilterBySlug: Record<string, Exclude<CatalogFilter, "all">> = {
  minecraft: "popular",
  rust: "popular",
  palworld: "popular",
  discord: "popular",
  ark: "popular",
  arma: "popular",
  "counter-strike": "popular",
  gta: "popular",
  factorio: "popular",
  hytale: "popular",
  "scp-secret-laboratory": "popular",
  squad: "popular",
  "team-fortress-2": "popular",
  unturned: "popular",
  "dont-starve": "popular",
  "risk-of-rain-2": "popular",
  rimworld: "popular",
  eft: "popular",
  "call-of-duty": "popular",
  "among-us": "popular",
  "vintage-story": "popular",
  "spacestation-14": "popular",
  "red-dead": "popular",
  nightingale: "popular",
  starrupture: "popular",
  "voyagers-of-nera": "popular",
  windrose: "popular",

  aska: "survival",
  astroneer: "survival",
  barotrauma: "survival",
  scum: "survival",
  sonsoftheforest: "survival",
  "the-forest": "survival",
  "the-isle": "survival",
  "path-of-titans": "survival",
  sunkenland: "survival",
  "subnautica-nitrox-mod": "survival",
  vein: "survival",
  "smalland-survive-the-wilds": "survival",
  thefront: "survival",
  renown: "survival",

  doom: "shooter",
  "half-life": "shooter",
  "half-life-2-deathmatch": "shooter",
  "open-fortress": "shooter",
  "team-fortress-2-classic": "shooter",
  "quake-live": "shooter",
  urbanterror: "shooter",
  xonotic: "shooter",
  "wolfenstein-enemy-territory": "shooter",
  openarena: "shooter",
  "americas-army": "shooter",
  mohaa: "shooter",
  r5reloaded: "shooter",
  fps: "shooter",
  "nazi-zombies-portable": "shooter",
  soldat: "shooter",
  "soldat-2": "shooter",
  cs2d: "shooter",

  avorion: "sandbox",
  starbound: "sandbox",
  starmade: "sandbox",
  stationeers: "sandbox",
  stormworks: "sandbox",
  "terratech-worlds": "sandbox",
  "tower-unite": "sandbox",
  "wurm-unlimited": "sandbox",
  sandbox: "sandbox",
  survival: "sandbox",
  "swords-n-magic-and-stuff": "sandbox",
  "cubic-odyssey": "sandbox",
  cubeengine: "sandbox",
  veloren: "sandbox",
  "solace-crafting": "sandbox",

  beamng: "simulation",
  trackmania: "simulation",
  "truck-simulator": "simulation",
  "kerbal-space-program": "simulation",
  "mount-blade-ii-bannerlord": "simulation",
  "nuclear-option": "simulation",
  racing: "simulation",
  "carrier-command-2": "simulation",
  factory: "simulation",
  "just-cause": "simulation",

  archean: "other",
  "ftl-tachyon": "other",
  hogwarp: "other",
  "league-sandbox": "other",
  losangelescrimes: "other",
  "midnight-ghost-hunt": "other",
  neosvr: "other",
  "neverwinter-nights-ee": "other",
  "novalife-amboise": "other",
  openra: "other",
  puck: "other",
  resonite: "other",
  "sonic-robo-blast-2": "other",
  sourcecoop: "other",
  svencoop: "other",
  teeworlds: "other",
  ddnet: "other",
  ddracenetwork: "other",
  supertuxkart: "other",

  "vps-nat": "vps",
  "vps-kvm-pl": "vps",
  "vps-kvm-de": "vps",
  "vps-kvm-nl": "vps",
  "torrent-box": "apps",
  webhost: "apps",
  dedicated: "dedicated",
};

export function gameCatalogFilter(slug: string): Exclude<CatalogFilter, "all"> {
  return catalogFilterBySlug[slug] ?? "other";
}

export function matchesGameCatalogFilter(slug: string, filter: CatalogFilter): boolean {
  if (filter === "all") return true;
  if (filter === "apps") return slug === "torrent-box" || slug === "discord" || slug === "webhost";
  if (filter === "vps") return slug.startsWith("vps-");
  if (filter === "dedicated") return slug === "dedicated";
  return gameCatalogFilter(slug) === filter;
}

const filterOrder: Record<Exclude<CatalogFilter, "all">, number> = {
  popular: 0,
  survival: 1,
  shooter: 2,
  sandbox: 3,
  simulation: 4,
  other: 5,
  vps: 6,
  apps: 7,
  dedicated: 8,
};

/** Explicit top-of-list order for the most requested titles. */
const popularityRank: Record<string, number> = {
  minecraft: 0,
  rust: 1,
  palworld: 2,
  discord: 3,
  hytale: 4,
  ark: 5,
  "counter-strike": 6,
  gta: 7,
  factorio: 8,
  "scp-secret-laboratory": 9,
  arma: 10,
  squad: 11,
  "team-fortress-2": 12,
  unturned: 13,
  "dont-starve": 14,
  rimworld: 15,
  "risk-of-rain-2": 16,
  eft: 17,
  "call-of-duty": 18,
  "among-us": 19,
  "vintage-story": 20,
  "spacestation-14": 21,
  "red-dead": 22,
  nightingale: 23,
  starrupture: 24,
  "voyagers-of-nera": 25,
  windrose: 26,
  "vps-kvm-pl": 100,
  "vps-kvm-de": 101,
  "vps-kvm-nl": 102,
  "vps-nat": 103,
  webhost: 104,
  "torrent-box": 104.5,
  dedicated: 105,
};

function planPopularity(slug: string): number {
  return popularityRank[slug] ?? 1000 + filterOrder[gameCatalogFilter(slug)];
}

/** Most popular titles first, niche/other last; A–Z after that. */
export function compareGameCatalogPlans(
  a: { slug: string; name: string },
  b: { slug: string; name: string },
  locale: string,
): number {
  const byPopularity = planPopularity(a.slug) - planPopularity(b.slug);
  if (byPopularity !== 0) return byPopularity;
  const byFilter = filterOrder[gameCatalogFilter(a.slug)] - filterOrder[gameCatalogFilter(b.slug)];
  if (byFilter !== 0) return byFilter;
  return a.name.localeCompare(b.name, locale, { sensitivity: "base" });
}
