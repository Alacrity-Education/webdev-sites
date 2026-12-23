# eganprod: Egan Prod, snail meat and shells (Fântânele, Mureș)

Source: https://www.eganprod.ro/, read on 22 December 2026. There is no `robots.txt` (404), no terms page,
no copyright notice and no notice of a move. Romanian, English and French exist in full, five pages each.

## Original menu and where each item went

The menu is flat, so it stays flat. The logo leads to the home page, as before.

| Original (RO / EN / FR) | Here |
| --- | --- |
| Despre noi / About us / Société (also the original home page) | `/despre-noi`, `/en/about-us`, `/fr/societe` |
| Produse / Products / Produits | `/produse`, `/en/products`, `/fr/produits` |
| Melci / Snails / Escargots | `/melci`, `/en/snails`, `/fr/escargots` |
| Galerie / Gallery / Galerie | `/galerie`, `/en/gallery`, `/fr/galerie`: all 15 photos, in the original order |
| Contact | `/contact`, `/en/contact`, `/fr/contact`: the form became a prepared e-mail |
| Ro, Eng, Fr | RO, EN, FR in the bar; each leads to the same page in that language |

The home page is new: products, factory, species, source of the snails, contact.

## Choices

- Colours from the logo: red `#a20b35`, green `#1d7534` (darker than the logo's `#228b3d`, for white text). Font: Cabin.
- `public/logo.svg` was traced from the logo in the site's header picture. The snail is the only motif.
- Photos are linked from eganprod.ro (at most 800x600, so the first photo fills half the screen). `public/og.jpg` is a changed copy of `gallery/pic10.jpg`.
- Of the nutrition text, only the sentence about composition is kept, attributed to the company. Statements about illnesses are left out.
- The company describes a quality system based on HACCP. No certificate is published, so the pages never say "certified".

## One value per fact, the same in all three languages

Meat more than 300 t, shells 100 t, more than 14 years, 6th place: only on the about page, "according to the company".
Meat is sorted by size, frozen at -22 °C for at least 8 hours and stored at -18 °C. Pages never refer to another language's page.
Each language uses its own name for Helix aspersa.

## Questions for the firm

- How much meat and how many shells are produced, and in which period?
- How many years of experience, and since which year?
- What does the ranking say, and for which year?
- Is the meat sorted by size or by weight? What is the storage temperature?

## Open placeholders

- Prices, minimum order, delivery times and countries.
- Size grades, shelf life, documents that come with the goods, packing of the snail foam.
- Certificates and veterinary approvals with dates, tax number, Trade Register number, founding year, year of the ranking.
- Working hours, sales contact, places, season and prices for live snails.

## For the next site

- Three languages: `src/site/render.tsx` makes the page functions for each language, and pages with the same `key` find each other for the language switch.
- `crawl.mjs` does not know the French notice ("Site non officiel") and reports each French page. The notice is there.
- A logo on a busy photo can still be traced: enlarge 14 times, blur, separate by colour, then `potrace` one layer per colour.
- Overpass (OpenStreetMap data) answered 406 to plain `curl`, so there is no drawn map; the map link opens the point from the company's own map.
- Common names of species: use the name from the same language's page. "Roman snail" is the usual English name of Helix pomatia, so a literal translation of "melcul roman" would name the wrong species.
