# termoplusind

Redesign prototype for TERMOPLUS IND SRL (TermoPlus+), heating, water and gas fittings shop, Miercurea Ciuc, Harghita county.
Source: https://termoplusind.ro/. Hungarian by default, Romanian with `?nyelv=ro`.

## Original menu and where each item went

| Original (HU / RO) | Here |
| --- | --- |
| Kezdőlap / Home | `/`, `/ro` |
| Rólunk / Despre noi | `/rolunk`, `/ro/despre-noi` |
| Termékek / Produse, and the side list of 13 product groups | Dropdown with "all products" first, then the 13 groups in the same order: `/termekek/<group>`, `/ro/produse/<group>`. The side list stays on the product pages from 1120 px |
| Subgroups and products | Sections and entries on the page of their group, each with its own `#address`; all of them are in the search on `/termekek` |
| Szolgáltatások / Servicii | `/szolgaltatasok`, `/ro/servicii` |
| Kapcsolat / Contact | `/kapcsolat`, `/ro/contact` |
| GDPR, Sütihasználat / Cookie-uri (footer) | Links to the official pages |
| Brand logo column | Home page and about page |

## Questions for the company

- Photos of the shop, the team and the installations?
- Holiday hours; is the shop closed on Sundays?
- Current price of the Atlantic F117 convectors?
- Area of the free delivery, delivery times, service fees?
- Tax code and trade register number?
- Which products are in the subgroups that show only a name (Saunier Duval and Ferroli gas boilers, stoves, bathroom radiators, submersible and domestic water pumps, tank in tank and stainless coil tanks, underfloor heating with water, pipes, sanitary ware)?
- Technical data to confirm: Calpak glass and insulation, Austria Email working pressure, Ferroli Clan N output per element, efficiency of Vitodens, output of Ecofilm, Woody, Viadrus and Sárkány boilers?

## Choices

- Both languages give the same facts: founded in 2002, "one of the best known" shops, free delivery, service during and after warranty.
- The Atlantic prices are called "orientative", with a request to phone.
- Warranty periods and percentages of saving are left to the offer.
- Termofarc FI-NSP shows the brand logo.

## Design

- Blue and red come from the wordmark: cold and hot. The plus of the wordmark marks lists and tables that open. The logo is redrawn as lines (`src/components/Logo.tsx`).
- The first photo is a crop of the photo the company uses as page background, resized to two widths. All other photos are linked.
- `public/terkep.svg` is drawn from OpenStreetMap data; the red building is number 6, and the company's own map pin falls on it.

## Notes for the next site

- Technical tables: one model per row. On a phone each model becomes a short list.
- `content/products/` holds one bilingual file per product group; `src/data/index.ts` builds the pages, the menu and the language switch from it.
- A grid box with a fixed height needs `grid-template: minmax(0, 1fr) / minmax(0, 1fr)`, or `height: 100%` on the picture has no effect.
- A dropdown with 14 links reads better down the columns: `grid-auto-flow: column` with fixed rows.
- A map with labels can be enlarged around its point on phones with a wider inner box and a negative margin.
- Search keywords count for a whole product group. Use only words true of every product in it: "kondenzációs" on the gas boilers also returned boilers that are not condensing.
- `minmax(min-content, 2fr)` in label and value rows keeps "2070 × 1070 × 95" inside a 320 px screen; test with the tables open.
