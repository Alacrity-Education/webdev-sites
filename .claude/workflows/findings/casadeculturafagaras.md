# casadeculturafagaras: Casa Municipală de Cultură Făgăraș

Source: https://casadeculturafagaras.ro/ (read 2026-12-22). `robots.txt` allows the pages used.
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
| Footer: Parteneri | "Legături"; cetateafagarasului.ro is left out |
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

## Questions for the house

- Which address should be shown: str. Mihai Viteazul 1 (seat) or str. Azotului 1A (secretariat)? Both are shown, named.
- What is the course price now? 500 lei per school year is shown, with the year.
- Which courses are offered? The 2024 list is used.
- What are the secretariat hours and days? 8–16 is shown, the others with their context.
- Which Facebook address is right? The one of the 2025 bulletin is used.
- In which order did the rock, jazz and folk acts of Trei seri culturale 2024 play? The poster is followed.
- Is Amurgul baroc beside the cathedral or beside the citadel? Both are named; they are neighbours.
- Was Mândră-i Țara Oltului on 1–8 March? 1–8 March is used.
- Which name is right: "Casa Municipală de Cultură" or "Casa de Cultură a Municipiului"? The first is used, as in the 2026 regulation.
- State of the building works, reopening date, places used meanwhile?
- Can halls be rented now, with which fees, seats and equipment, and which photo is which small hall?
- Courses for 2026–2027: offer, prices, timetable, teachers, places?
- Upcoming events; ticket office hours?
- Who is in the current team?
- Founding year and history; budget, balance sheet and annual programme?

## For the next site

- The 2026 regulation, the bulletin with opening hours and the job notice with the current address are scans: read them.
- Helpers of several sites share one scratch folder. Two photos in ours came from another town's institution. Use a folder per site and check what a downloaded picture shows.
- Full-page screenshots left the main hall photo blank on `/sali`; the viewport screenshot showed it.
- A function exported from a `'use client'` file cannot be called in a server component; keep date formatting in a shared file.
