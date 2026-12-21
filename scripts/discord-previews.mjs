import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { sep } from "node:path";

// Discord reads the static <head> without running JavaScript.
// https://docs.discord.com/developers/link-previews/component-embeds
const site = "https://alfahost.eu" + (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const labels = {
  pl: ["Zobacz ofertę", "Nasz Discord"],
  en: ["View plans", "Join our Discord"],
  fr: ["Voir les offres", "Notre Discord"],
  uk: ["Переглянути тарифи", "Наш Discord"],
  ru: ["Посмотреть тарифы", "Наш Discord"],
};
const entities = { amp: "&", quot: '"', apos: "'", "#x27": "'", "#39": "'", lt: "<", gt: ">" };

function metadata(head, key) {
  const value = head.match(new RegExp('<meta property="og:' + key + '" content="([^"]*)"'))?.[1];
  return value?.replace(/&([#\w]+);/g, (entity, name) => entities[name] ?? entity)
    .replace(/[\\[\]*_~`]/g, "\\$&");
}

function artwork(locale, slug) {
  if (slug) {
    const name = slug === "vps-kvm-pl" ? "vps" : slug;
    for (const ext of ["webp", "jpg", "png"]) {
      const file = "/offers/" + name + "." + ext;
      if (existsSync("out" + file)) return file;
    }
  }
  const folder = locale === "pl" ? "PL/exports/07-podglad-linku" : "EN/exports/07-link-preview";
  return "/brand-assets/localized/" + folder + "/og-1200x630.png";
}

let count = 0;
for (const file of readdirSync("out", { recursive: true })) {
  const path = file.split(sep).join("/");
  if (!/(^|\/)index\.html$/.test(path)) continue;
  const route = path.slice(0, -"index.html".length);
  const [language, section, slug] = route.split("/");
  const locale = language || "en";
  if (!Object.hasOwn(labels, locale)) continue;
  const html = readFileSync("out/" + file, "utf8");
  const head = html.split("</head>", 1)[0];
  if (head.includes('id="discord:component-embed"')) continue;
  const title = metadata(head, "title");
  const description = metadata(head, "description");
  if (!title || !description) throw new Error("Missing Open Graph metadata in " + file);

  const url = site + "/" + route;
  const target = ["offer", "hosting", "vps", "game-servers", "nat-vps", "self-hosted"].includes(section)
    ? url : site + "/" + locale + "/hosting/";
  const image = artwork(locale, section === "offer" ? slug : null);
  const [plans, community] = labels[locale];
  const component = {
    type: 17,
    accent_color: 0xff2442,
    components: [
      { type: 10, content: "## [" + title + "](" + url + ")\n" + description },
      { type: 12, items: [{ media: { url: site + image } }] },
      { type: 1, components: [
        { type: 2, style: 5, label: plans, url: target },
        { type: 2, style: 5, label: community, url: "https://discord.gg/VtNffkE9Vw" },
      ] },
    ],
  };
  const json = JSON.stringify({ component }).replaceAll("<", "\\u003c");
  if (Buffer.byteLength(json) > 3000 || !existsSync("out" + image) || !html.includes("</head>")) {
    throw new Error("Invalid Discord preview in " + file);
  }
  const tag = '<script id="discord:component-embed" type="application/json">' + json + "</script>";
  writeFileSync("out/" + file, html.replace("</head>", () => tag + "</head>"));
  count++;
}
console.log("Added Discord previews:", count);
