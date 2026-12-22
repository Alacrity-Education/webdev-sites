# muzeevalcea: findings

Site: https://muzeevalcea.webdev.alacrity.ro, branch `site/muzeevalcea`. Official site: https://muzee-valcea.ro, read on 22 December 2026. Romanian only: the original has English versions of three museum pages, not of the site.

## Where things are

| To change | Edit |
| --- | --- |
| A museum: text, address, phone, photos, neighbours | `content/locations/NN-<slug>.json` |
| Opening hours, ticket prices, free entry, other fees | `content/globals/program.json` (one copy; a museum points to its price list with `fees`) |
| Events | `content/events/<year>-<n>.json`, where `n` is the number in the official address `?f=news&n=<n>` |
| Documents, publications | `content/globals/documents.json`, `publications.json` |
| Menu | `content/globals/header.json`; the entry with `"locations": true` lists the museums by itself. The footer uses the same data |
| Phone, e-mail, date of the last check (`CHECKED`) | `src/site/meta.ts` |
| Colours, spacing | `src/app/globals.css` |

## Original menu and where each item went

| Original | Now |
| --- | --- |
| Prima pagină | logo |
| Anunțuri & informații | group "Anunțuri și informații", page `/anunturi-informatii`; the list of closed competitions is the external link "Arhiva de anunțuri" |
| Evenimente | `/evenimente`: 63 items with their dates, each linked to its official page. Left out: a call for papers (n=28) |
| Declarații de avere | external link in "Anunțuri și informații" |
| Strategia Națională Anticorupție 2021–2025 | `/anunturi-informatii#anticoruptie` |
| Contact | `/contact` |
| Sidebar "Muzee în județul Vâlcea", 8 entries | group "Muzee", one page each under `/muzee/`, split into Râmnicu Vâlcea and county |
| Sidebar "Publicații" | group "Publicații", `/publicatii` |
| Sidebar "Galeria foto", 15 albums | `/galerie-foto`: 7 albums on the museum pages, 8 thematic ones linked to the official site |
| Map page | `/muzee` and the home page, drawn from OpenStreetMap |
| Welcome text | home page, "Din 1949 până azi" |
| Centrul de resurse bibliografice | `/anunturi-informatii#guvernare-deschisa` |
| Consiliul Județean, Facebook | footer |
| 2005 programme, sponsor banner | left out |

"Program și tarife" is the only new entry: hours were at the foot of each museum page and prices in a PDF.

## Open placeholders

- Muzeul Viei și Vinului, Drăgășani: description, photos, closing day, price. Its hours come from the official page `?f=muzee&m=4`. The page here takes the place of the outside link in the original menu.
- When the summer and winter hours start at the other seven museums (only the Drăgășani page gives months: April–October, November–March); holiday hours. The home page therefore says only whether today is a visiting day.
- Price for pupils and students who come alone (only groups of 10 or more are listed).
- Booking, wheelchair access, parking.
- Upcoming events (newest published: March–April 2023); current announcements; cover of the Perișani catalogue.
- A photo of the outside of the history museum and of the Costești collection.

## Official pages that disagree

- Govora museum: three names. The menu name is used; the 2024 regulation says "Colecția de Arheologie și Artă Bisericească", the 2026 fees "Muzeul de Arheologie și Carte Bisericească".
- Village museum: the Romanian page says over 12,000 objects, the English one over 42,000. The Romanian figure is used.
- Anton Pann house: the English page adds Thursday as a closing day in summer. The Romanian page is used.
- Cula Greceanu: 16th-century beginnings and a late 18th-century building are told as tradition and as evidence.
- Two Facebook addresses: the one on the home page is used.
- The village museum has a mobile number; the site shows the central number instead.
- Exhibition n=2 ("8–25 martie") has no year; it sits under 2005 because of its place in the list.

## For the next site

- **An SVG `clipPath` id can collide with a section id.** The map's `id="judet"` was also a section on `/muzee`, so there the rivers ran out of the county and over the credit line, while the home page looked right.
- **Look for pages beside the menu.** The opening hours of the Drăgășani museum are on `m=4`, next to the seven museum pages the menu lists.
- **`SiteMenu` marks the wrong group when only the button links to a page.** A group with a link such as `/program-tarife#tarife` was marked current on `/program-tarife`, because `cta` was not counted. Fixed here in `src/components/SiteMenu.tsx` (`whole` also looks at `cta`); worth moving to `parts/`.
- **Tests without load on the source site.** The browser tools load every linked photo at once. Route the source domain to local copies (`context.route`) for screenshots, and check the real photos one at a time with a pause; the photo loop at the end of `crawl.mjs` asks for three at once.
- `map_to_area` in Overpass gives outline, rivers and museum positions in one query. Two public servers returned errors, a third answered. Nominatim answers a county outline with `county=` and `polygon_geojson=1`, not with a free search. Clip the rivers to the outline with `clipPath`.
- A photo under 800 px wide still works as a first screen if it fills half of it and a flat colour fills the other half.
- A scanned emblem of straight lines is quicker to redraw from measured points than to trace.
- Eight cards in one column make a very long phone page. Below 600 px the card becomes a row with a small picture.

## Images

All photos are linked from muzee-valcea.ro/galerie, none is copied. `public/emblema.svg` is the museum's emblem, redrawn from the letterhead of its 2026 fee decision; the favicon is made from it. Not used: photos with guests at openings, the folk costume album (people posing) and the Ziua Iei poster (children).

## Fixes after the independent check, 22 December 2026

- Govora museum: its page now gives the three published names and where each comes from (site menu, 2024 regulation, 2026 fees).
- Village museum: 12.000 objects on the Romanian page, 42.000 on the English one (`?f=muzee&m=3&lb=en`). Both are named.
- Anton Pann house: the English page (`?f=muzee&m=6&lb=en`) adds Thursday as a closing day in summer. Noted on the museum's page (`hoursNote`) and on `/program-tarife`.
