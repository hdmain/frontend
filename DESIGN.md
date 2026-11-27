# AlfaHost visual direction

Black Weekend campaign: November 27–30, 25% off all products and services with the required promo code `BlackWeekend25`. Use near-black surfaces, warm gold accents and bold Syne typography. The persistent shared-header banner, homepage hero coupon and footer callout use localized campaign copy from `src/lib/blackWeekend.ts`. Retain the crimson wolf mark, saved light-theme preference, language/currency controls and live catalogue pricing. Advertised savings require the code at checkout; catalogue prices remain authoritative.

Cinematic dark hosting storefront. Preserve existing English, Polish and Russian content, currency selection, product availability and offer routes.

Use near-black charcoal surfaces, warm off-white text and a focused crimson accent. Syne is the display voice; Manrope handles reading and controls. Large, balanced headings and generous section spacing establish hierarchy. The existing data-centre photograph is the hero's visual anchor, desaturated with crimson lighting and a dark directional scrim. Photography is illustrative; it does not certify a specific facility.

Motion stays minimal: retain the hero entrance, reveal below-the-fold headings and selected cards once with a 12px rise over 560ms, and use short transitions for navigation, button arrows and the mobile menu. Keep content visible without JavaScript and disable added movement for reduced-motion preferences. Benefits and infrastructure details use open layouts and fine separators. Product cards retain game imagery, pricing and clear availability. Buttons follow the existing shadcn/Base UI contract and use CSS Modules to match this project's styling pipeline.

Default to dark. Retain the user's explicit light-theme preference and the theme toggle. Ensure visible keyboard focus, responsive layouts, readable contrast and accessible disclosure controls.

The light theme uses cool off-white backgrounds, white cards, slate text and deep crimson actions. Keep photography crisp on service cards; use a separate pale directional scrim for the hero. Logos stay dark and legible, availability badges use a pale green surface, and the footer wordmark retains visible contrast. Initialize the saved theme before hydration and match the browser theme color.

Navigation uses three grouped disclosures: hosting offers, company/infrastructure and support. Product links lead to dedicated localized game-server, NAT VPS and VPS pages; infrastructure, DDoS and FAQ also have standalone routes. Keep native links, visible current-page states, click-outside dismissal and Escape/Tab/ArrowDown keyboard access. On small screens the same groups expand inside the mobile navigation. Preserve catalog availability and the existing live package pricing on product pages.

The homepage presents service categories with links to their dedicated offers; product catalog cards belong on the product pages. The games catalog also includes Discord bot hosting. Game servers and NAT VPS are in Warsaw; KVM VPS is available in Germany and the Netherlands. Dedicated servers are in the EU. Use product-specific locations rather than claiming all servers are in Warsaw.

The localized product catalogue, starting-price fallbacks and resource ranges are synchronized from PAPI with `npm run sync:offers`. Commit the generated `src/i18n/papi-offers.json` when the catalogue changes so static product routes and metadata include every offer. Live prices, package specifications and availability continue to load from PAPI at runtime. KVM plans use SSD storage. Each KVM country has its own illustrative WebP image; the VPS category retains the rack photograph, and game-server categories have a separate gaming hero rather than repeating a product image.
