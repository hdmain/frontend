/**
 * Download real Steam gameplay screenshots for catalogue cards.
 * Usage: node scripts/download-game-images.mjs [--force]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const offers = JSON.parse(fs.readFileSync(path.join(root, "src/i18n/papi-offers.json"), "utf8"));
const outDir = path.join(root, "public/offers");
const force = process.argv.includes("--force");
fs.mkdirSync(outDir, { recursive: true });

/** Prefer existing dedicated photos for these slugs. */
const skip = new Set(["minecraft", "rust", "palworld", "discord"]);

/** Known Steam app IDs for reliable screenshot lookups. */
const steamIds = {
  "americas-army": 203290,
  "among-us": 945360,
  archean: 1287000,
  ark: 346110,
  arma: 107410,
  aska: 1898300,
  astroneer: 361420,
  avorion: 445220,
  barotrauma: 602960,
  beamng: 284160,
  "call-of-duty": 1938090,
  "carrier-command-2": 1481780,
  "counter-strike": 730,
  cs2d: 254430,
  cubeengine: 240720,
  "cubic-odyssey": 3017860,
  ddnet: 412220,
  ddracenetwork: 412220,
  "dont-starve": 322330,
  doom: 379720,
  eft: 1782210,
  factorio: 427520,
  factory: 434350,
  fps: 730,
  "ftl-tachyon": 212680,
  gta: 271590,
  "half-life-2-deathmatch": 320,
  "half-life": 70,
  hogwarp: 1554240,
  "just-cause": 225180,
  "kerbal-space-program": 220200,
  "league-sandbox": 1275990,
  "losangelescrimes": 1782210,
  "midnight-ghost-hunt": 1230540,
  mohaa: 9010,
  "mount-blade-ii-bannerlord": 261550,
  "nazi-zombies-portable": 992070,
  neosvr: 2519830,
  "neverwinter-nights-ee": 704450,
  nightingale: 1928870,
  "novalife-amboise": 1665460,
  "nuclear-option": 2168680,
  "open-fortress": 440,
  openarena: 1699610,
  openra: 17450,
  "path-of-titans": 1294420,
  puck: 2515760,
  "quake-live": 282440,
  r5reloaded: 1172470,
  racing: 244210,
  "red-dead": 1174180,
  renown: 3043160,
  resonite: 2519830,
  rimworld: 294100,
  "risk-of-rain-2": 632360,
  sandbox: 4000,
  "scp-secret-laboratory": 700330,
  scum: 513710,
  "smalland-survive-the-wilds": 768200,
  "solace-crafting": 2999780,
  soldat: 638490,
  "soldat-2": 1489480,
  "sonic-robo-blast-2": 845070,
  sonsoftheforest: 1326470,
  sourcecoop: 320,
  "spacestation-14": 1259420,
  squad: 393380,
  starbound: 211820,
  starmade: 244770,
  starrupture: 2785780,
  stationeers: 544550,
  stormworks: 573090,
  "subnautica-nitrox-mod": 264710,
  sunkenland: 2080690,
  survival: 108600,
  svencoop: 225840,
  "swords-n-magic-and-stuff": 975150,
  "team-fortress-2": 440,
  "team-fortress-2-classic": 440,
  teeworlds: 380220,
  "terratech-worlds": 1127500,
  "the-forest": 242760,
  "the-isle": 376210,
  thefront: 2285150,
  "tower-unite": 394690,
  trackmania: 2225070,
  "truck-simulator": 227300,
  unturned: 304930,
  urbanterror: 1328350,
  vein: 2933130,
  veloren: 1405900,
  "vintage-story": 1920470,
  "voyagers-of-nera": 2680010,
  windrose: 2999780,
  "wolfenstein-enemy-territory": 1784570,
  "wurm-unlimited": 366220,
  xonotic: 1767500,
  supertuxkart: 2255100,
};

/** Direct image URLs for titles Steam cannot cover well. */
const directUrls = {
  hytale: "https://hytale.com/static/images/gallery/gallery-1.jpg",
  "americas-army": "https://cdn.cloudflare.steamstatic.com/steam/apps/203290/library_hero.jpg",
  cs2d: "https://cdn.cloudflare.steamstatic.com/steam/apps/254430/library_hero.jpg",
  "just-cause": "https://cdn.cloudflare.steamstatic.com/steam/apps/225180/library_hero.jpg",
  "open-fortress": "https://cdn.cloudflare.steamstatic.com/steam/apps/440/ss_40c67d67b9d87cd767b16a21950bdd9b3ef43fc4.1920x1080.jpg",
  starrupture: "https://cdn.cloudflare.steamstatic.com/steam/apps/2785780/library_hero.jpg",
  supertuxkart: "https://cdn.cloudflare.steamstatic.com/steam/apps/2255100/library_hero.jpg",
  veloren: "https://cdn.cloudflare.steamstatic.com/steam/apps/1405900/library_hero.jpg",
  xonotic: "https://cdn.cloudflare.steamstatic.com/steam/apps/1767500/library_hero.jpg",
  neosvr: "https://cdn.cloudflare.steamstatic.com/steam/apps/2519830/ss_3f3c0e1b0e0e0e0e.jpg",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function shotIndex(slug, count) {
  if (count <= 1) return 0;
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) hash = (hash * 33 + slug.charCodeAt(i)) >>> 0;
  return hash % count;
}

async function searchSteam(term) {
  const url = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(term)}&l=en&cc=US`;
  const res = await fetch(url, { headers: { "User-Agent": "AlfaHostImageSync/1.0" } });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.items?.[0]?.id ?? null;
}

async function assetsForApp(appId, slug) {
  const url = `https://store.steampowered.com/api/appdetails?appids=${appId}&filters=screenshots,basic`;
  const res = await fetch(url, { headers: { "User-Agent": "AlfaHostImageSync/1.0" } });
  if (!res.ok) return null;
  const data = await res.json();
  const entry = data?.[String(appId)];
  if (!entry?.success) return null;
  const shots = entry.data?.screenshots;
  if (Array.isArray(shots) && shots.length) {
    const pick = shots[shotIndex(slug, shots.length)];
    return pick.path_full || pick.path_thumbnail || null;
  }
  return (
    entry.data?.header_image ||
    `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/library_hero.jpg`
  );
}

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { "User-Agent": "AlfaHostImageSync/1.0", Accept: "image/*,*/*" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const type = res.headers.get("content-type") || "";
  if (!type.includes("image") && !url.includes(".jpg") && !url.includes(".png") && !url.includes(".webp")) {
    throw new Error(`Not an image (${type}) for ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8_000) throw new Error(`Tiny file (${buf.length}b) for ${url}`);
  fs.writeFileSync(dest, buf);
  return buf.length;
}

const games = offers.en.filter((p) => p.category === "game" || p.slug === "discord");
const missing = [];
let ok = 0;

for (const game of games) {
  if (skip.has(game.slug)) {
    console.log(`skip dedicated ${game.slug}`);
    continue;
  }
  const destJpg = path.join(outDir, `${game.slug}.jpg`);
  if (!force && fs.existsSync(destJpg)) {
    console.log(`exists ${game.slug}`);
    ok += 1;
    continue;
  }

  try {
    if (directUrls[game.slug]) {
      const bytes = await download(directUrls[game.slug], destJpg);
      console.log(`saved direct ${game.slug} (${bytes} bytes)`);
      ok += 1;
      await sleep(200);
      continue;
    }

    let appId = steamIds[game.slug];
    if (!appId) {
      appId = await searchSteam(game.name);
      await sleep(400);
    }
    if (!appId) {
      missing.push(game.slug);
      console.warn(`no steam id ${game.slug}`);
      continue;
    }

    const shot = await assetsForApp(appId, game.slug);
    await sleep(350);
    if (!shot) {
      const hero = `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/library_hero.jpg`;
      const bytes = await download(hero, destJpg);
      console.log(`saved hero ${game.slug} <- ${appId} (${bytes} bytes)`);
      ok += 1;
      continue;
    }
    const bytes = await download(shot, destJpg);
    console.log(`saved ${game.slug} <- ${appId} (${bytes} bytes)`);
    ok += 1;
  } catch (err) {
    missing.push(game.slug);
    console.warn(`fail ${game.slug}: ${err.message}`);
  }
}

console.log(`\nDone. ok=${ok} missing=${missing.length}`);
if (missing.length) console.log("missing:", missing.join(", "));
