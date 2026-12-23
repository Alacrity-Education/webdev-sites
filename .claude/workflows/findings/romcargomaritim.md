# romcargomaritim

Romcargo Maritim, Constanța Sud-Agigea port: Ro-Ro terminal for vehicles (berths PL6 and 120).
Source: http://www.romcargomaritim.ro/ (English at `/`, Romanian at `/ro/`), read on 23 December 2026.
Here Romanian is at `/` and English at `/en`. The switch leads to the same page.

## Original menu and where it went

The original menu is flat in both languages, so there are no dropdowns. Seven items keep their order and labels; the footer lists all nine.

| Original (RO / EN) | Here |
| --- | --- |
| Despre / About (also the home page) | `/despre`, `/en/about`, with the photo gallery; summary on the home page |
| Facilitati portuare / Port Facilities | `/facilitati-portuare`, `/en/port-facilities` |
| Ferryboat | section on `/servicii#ferryboat`, `/en/services#ferryboat`, with a placeholder |
| Servicii / Services | `/servicii`, `/en/services` |
| Plan de Dezvoltare / Future development | section on `/facilitati-portuare#plan-de-dezvoltare`, `/en/port-facilities#future-development`, with a placeholder |
| Harti si Planuri / Maps & Plans | `/harti-si-planuri`, `/en/maps-and-plans` |
| Certificate / Certificates | `/certificate`, `/en/certificates` |
| Stiri / News | `/stiri`, `/en/news` (the CNN item is Romanian only, as in the original) |
| Contact | `/contact`, `/en/contact` |

Phone, Facebook link and languages of the original top bar: phone button and language link in the header, Facebook in the footer.

## Placeholders to fill

- Working hours (contact page).
- Ferryboat: description, crossings and conditions (services page).
- Future development: planned works and investments (port facilities page).

## Questions for the company

- Which berth has the quay height of 2.20 m, lowered to 1.80 m by the ramp? It has its own heading, without a berth.
- Are depth (7 m), maximum draft (6.5 m), storage area (105,000 m²) and capacity (7,500 vehicles) still current? How many vehicles a year?
- Which certificates are valid after 30 May 2026?
- Are washing, waxing, plastic protection and minor repairs available now?
- Which car makers, logistics companies and transit destinations are served today? The page speaks of them in the past tense.
- How many people work in the terminal?
- Should the company be named SA or SRL? The footer and the contact page use the name on the certificates of 2023.
- Which number should customers call first: +40 31 6200 600 or +40 241 602 121? Both are shown.
- Should the contact page name the directors? It shows the general contacts only.

## Choices

- Photographs are resized or cropped copies from the company's gallery (`content/photos.ts`). "2008–2013" comes from the dates in the files.
- The logo was redrawn from the published picture: the drawing by hand, the letters from Open Sans ExtraBold. The two waves of the logo part the page from the footer.
- The access map is drawn from OpenStreetMap data and follows the road on the company's own access plan: DN39, Eforie Nord, DN39A, Gate 10.
  The satellite pictures belong to a third party and are not copied. The port plan is.

## For the next site

- Map labels as HTML, placed in percent over an SVG without text, keep their size on phones (`AccessMap` in `src/components/Bits.tsx`).
- A route can be computed from the road geometry (`out geom`) with a shortest path limited to the roads named by the company; coastline ways joined into chains give the sea.
- With two languages, one table (`src/site/pages.ts`) for addresses, labels, titles and descriptions feeds the menu, the switch, the metadata and the footer.
- Two root layouts plus `src/app/global-not-found.tsx` and `experimental.globalNotFound` give a 404 page in the right language.
