# termoplusind

Redesign prototype for TERMOPLUS IND SRL (TermoPlus+), heating, water and gas fittings shop, Miercurea Ciuc, Harghita county.
Source: https://termoplusind.ro/ (Hungarian by default, Romanian with `?nyelv=ro`; read on 22 and 23 December 2026).

## Original menu and where each item went

| Original (HU / RO) | Here |
| --- | --- |
| Kezdőlap / Home | `/`, `/ro` |
| Rólunk / Despre noi | `/rolunk`, `/ro/despre-noi` |
| Termékek / Produse, and the side list of 13 product groups | Dropdown with "all products" first, then the 13 groups in the same order: `/termekek/<group>`, `/ro/produse/<group>`. The side list stays on the product pages from 1120 px |
| Subgroups (47) and products (54 entries, two of them empty repeats) | Sections and entries on the page of their group, each with its own `#address`; all of them are in the search on `/termekek` |
| Szolgáltatások / Servicii | `/szolgaltatasok`, `/ro/servicii` |
| Kapcsolat / Contact | `/kapcsolat`, `/ro/contact` |
| GDPR, Sütihasználat / Cookie-uri (footer) | Links to the official pages |
| Brand logo column | Home page and about page |

## To be completed by the company

- Photos of the shop, the team and the installations.
- Holiday hours, and whether the shop is closed on Sundays.
- Current price of the Atlantic F117 convectors. The published prices carry no date, so the table is called "orientative" and asks visitors to phone.
- Area of the free delivery, delivery times, service fees.
- Tax code and trade register number.
- Range for the subgroups that have only a name: Saunier Duval and Ferroli gas boilers, stoves, bathroom radiators, submersible and domestic water pumps, tank in tank and stainless coil tanks, underfloor heating with water, all pipes, all sanitary ware.

## Choices and differences between the two languages

- Founding year 2002 stands only in Romanian; free delivery and "the oldest shop" only in Hungarian; service during and after warranty only in Romanian. Both languages here have all of it, except that each keeps its own sentence about how long or well known the shop is.
- Where the two versions of a product give different figures, the figure is left out: Calpak glass thickness and insulation, Austria Email working pressure, Ferroli Clan N output per element, efficiency of Vitodens, output of Ecofilm.
- Woody wood boiler: the Hungarian data are for a "Hőterm Carbon", so its table is not shown.
- Viadrus: the output row of the Romanian table is unclear, so the page gives the Hungarian range, 20 to 50 kW.
- Sárkány: the two languages name the second output row differently (coal, maximum); only the nominal output is shown.
- Warranty periods and percentages of saving from the product texts are left out: no date and mostly the manufacturers' words.
- Iron pipes: Hungarian says iron, Romanian says cast iron; each page keeps its word. The photo carries another company's mark, so the entry has none.
- Termofarc FI-NSP has no photo; the brand logo stands there.
- Spelling was tidied (solare, pardoseală, gazeificare, ș and ț).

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
- The official home page opens in Romanian with `?nyelv=ro`; its other pages do not take the language from the address.
