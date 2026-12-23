# mindens

Redesign prototype for MINDEN-S S.R.L., road haulage, Odorheiu Secuiesc. 

## Sources

- https://minden-s.ro/ in three languages (Romanian, Hungarian, English). No robots.txt (404) and no terms page; the pages carry a plain copyright line.
- Firm data: `contact_ro.html` (2026). Introduction, team and vehicle list: the Romanian pages of 2024.
- Order form: `megrendelo.doc`. The list "Ce date ne trimiteți" follows its fields.

## Original menu and where each item went

The original is a flat bar, so this one is flat too, with the same order and labels in each language.

| Original (RO) | Here |
| --- | --- |
| Home (language chooser) | `/`, with RO, HU, EN in the bar and in the footer |
| Introducere | `/introducere` |
| Comanda | `/comanda` (phone, e-mail, order form; link to online ordering for customers with an account) |
| Contact | `/contact` |
| Team | `/echipa` (office names and roles, company phones) |
| Parcauto | `/parc-auto` |
| Legislatie | `/legislatie` (documents linked on minden-s.ro; not in the English menu, as in the original) |
| Util | `/util` |
| Login | not carried over |
| Albumok (Hungarian menu only) | link on the Hungarian page `/hu/hasznos`, to keep the bar at seven items |

Hungarian pages are under `/hu`, English pages under `/en`. All addresses are in `src/lib/i18n.ts`.

## Decisions

- On the home page a drawing that stands for several trucks shows the shortest and the longest load space of its group; on `/parc-auto` it shows one named truck.
- The office team carries the year of its list, 2024.
- The trucks are SVG side views in metres, drawn from the published load space sizes (`src/components/Truck.tsx`). Cabs and wheels are schematic. All drawings share one viewBox width, so they share one scale at every screen size.
- The vehicle list uses the Romanian page. Vehicles are grouped here by payload.
- Two photos are cropped and resized copies (`HR54MIN.jpg`, `HR08MON.jpg`), the logo is a smaller copy; the others are linked. Photos with another company's lettering were left out; `HR08MON.jpg` is cropped below the dealer's name on the sun visor.
- Drivers, mechanics and personal mobile numbers are left out, except the transport coordinator's number, which is on the company's contact page.
- The map is drawn from OpenStreetMap data around the coordinates that the company links to.

## Questions for the company

- What are the office hours? (placeholder on Contact)
- Which countries and routes do you serve? (placeholder on Comandă)
- Is the vehicle list of 2024 still current? Please confirm the figures for HR-54-MON, HR-07-MON, HR-17-MON, HR-75-BEA, HR-24-BEA, and the total payload of the tandem HR-11-MON.
- Which payload classes should the introduction name?
- Is the office team unchanged?
- Is the bank account list current?

## For the next site

- customs.ro refuses ClaudeBot: its link is unchecked. artri.ro and validari.ro did not answer, so they are not linked.
- When Overpass is down, one request to `https://api.openstreetmap.org/api/0.6/map.json?bbox=...` for a small area gives the same data for a street map.
- Three languages with different menus: one table of addresses (`PATHS`) in menu order feeds the menu, the routes, the language switch and hreflang.
