# casadeculturafagaras: Casa Municipală de Cultură Făgăraș

Source: https://casadeculturafagaras.ro/ (read 2026-12-22). `robots.txt` allows everything but `/wp-admin/`.
Live: https://casadeculturafagaras.webdev.alacrity.ro

## Menu

Original order: Acasă, Despre noi, Echipa, Evenimente, Țara Făgărașului, Cursuri, Săli, Contact, Interes public (dropdown with six pages).

| Original | Here |
| --- | --- |
| Acasă | the logo |
| Despre noi, Echipa, Evenimente, Țara Făgărașului, Cursuri, Săli | pages with the same names, same order |
| Contact | `/contact`, the one highlighted button, so it moved after Interes public |
| Interes public (a group without a page in the menu) | dropdown; its first link is `/interes-public`, which also covers the official page of the same name |
| Interes public > Codul de conduită, Concursuri, Declarația de avere, Declarația de integritate, Drepturi salariale, Regulament de funcționare | sections of `/interes-public`, each linking to the official page, where the scans are |
| Footer: Parteneri | "Legături"; cetateafagarasului.ro did not answer and is left out |
| Contact form | e-mail links with a ready subject |

## How the site is built

- `src/blocks/RenderBlocks.tsx` maps `blockType` to `src/blocks/cmc/` (`Heroes`, `Agenda`, `Text`, `Visit`). An unknown type fails the build.
- `src/components/cmc/`: `content.ts` (types and readers), `ui.tsx` (`Section`, `Photo`, `A`, `Rich`, `Missing`, `Button`), `EventList.tsx` (upcoming and past, split in the browser).
- One root layout in `src/app/layout.tsx`, so `src/app/not-found.tsx` really becomes `out/404.html`.
- `src/app/globals.css` is plain CSS; Tailwind is off in `postcss.config.js`.

| Change | File |
| --- | --- |
| Add an event | `content/events/<id>-<slug>.json`: `start`, `end`, `time`, `place`, `price`, `image`, `programme`; it gets its own page and moves to the archive by itself |
| "Checked on" date | the box in `src/components/cmc/EventList.tsx` |
| Hall fees and their date | both `content/pages/1-home.json` and `7-sali.json` |
| Course list and prices | `content/pages/6-cursuri.json` |
| Team | `content/people/` |
| Menu and footer columns | `content/globals/header.json` |
| Address of the secretariat | `1-home.json`, `src/blocks/cmc/Visit.tsx`, `src/Footer/Component.tsx` |

Style: red `#b01e2d` from the logo, gold only beside "De completat", Open Sans (the logo's lettering). The motif is the three dancing figures, traced from the 678 px logo into `public/sigla.svg`; events without a usable poster show it.

## Images

Linked from the official site: posters, hall photos and team portraits. Copies are kept only where changed:

| File | Change |
| --- | --- |
| `1-sala-mare` | 6896 px camera file, resized |
| `2-fatada` | brightened, resized |
| `3-public` | resized |
| `4-afis-bucurie-patrat`, `5-afis-in-buzunar-patrat` | cropped to leave out young performers, squared |

No image for Acoustic Boyz and the charity evening: their posters show or name pupils. The course posters show children.

`public/harta.svg` is drawn from OpenStreetMap data; its labels are in `Visit.tsx`. OpenStreetMap has no number 1A on strada Azotului, so the link opens the street, not the door. On phones the map is a square crop and the "Secretariat" sign moves inside it.

## Where the official pages disagree

| Subject | Sources | Here |
| --- | --- | --- |
| Address | str. Mihai Viteazul 1 (seat, 2026 regulation) and str. Azotului 1A (secretariat, notice of 11.11.2026) | both, named |
| Course price | 400 lei (2021) and 500 lei per school year (2024) | 500 lei, with the year |
| Course list | the older pages list modern dance; 2024 does not, and adds double bass, accordion and seniors' dance | the 2024 list |
| Hours | 8–16 (bulletin, 2025), 9–17 and 10–17 by phone (2024), 10–14 on weekdays for the job contest (2026) | 8–16, the others with their context |
| Facebook | the header address and the one in the 2025 bulletin | the bulletin's |
| Trei seri culturale 2024 | order of rock, jazz and folk acts in the text and on the poster | the poster |
| Amurgul baroc | beside the cathedral (text), beside the citadel (poster) | both; they are neighbours |
| Mândră-i Țara Oltului | 1–8 March (text), sign-up 14–28 February (poster) | 1–8 March |
| Name | "Casa Municipală de Cultură" and, in the logo, "Casa de Cultura a Municipiului" | the first, used in the 2026 regulation |

## Open placeholders

- State of the building works, reopening date, places used meanwhile.
- Whether halls can be rented now, current fees, seats, equipment, and which photo is which small hall.
- Courses for 2026–2027: offer, prices, timetable, teachers, places.
- Upcoming events; ticket office hours.
- Days on which the secretariat is open.
- Current team (the official page dates from March 2022).
- Founding year and history; budget, balance sheet and annual programme.

## For the next site

- Facts were in pictures: the 2026 regulation, the bulletin with opening hours and the job notice with the current address are all scans.
- Helpers of several sites share one scratch folder. Two photos in ours came from another town's institution. Use a folder per site and check what a downloaded picture shows.
- Full-page screenshots left the main hall photo blank on `/sali`; the viewport screenshot showed it.
- A function exported from a `'use client'` file cannot be called in a server component; keep date formatting in a shared file.
