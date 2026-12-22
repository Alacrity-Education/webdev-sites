# mavgl: findings

Site: https://mavgl.webdev.alacrity.ro, branch `site/mavgl`. Source: https://mavgl.ro, read on 22 December 2026. 13 pages, 11 event pages and the 404 page. Romanian only, like the original.

## Menu

The original has two menus: a bar at the top and a permanent column on the left, plus four floating tabs. Here there is one bar.

| Original | Here |
| --- | --- |
| Acasă (bar and column) | Logo → `/`; its long text is on `/muzeul` and `/muzeul/colectia`; the holiday programme is on `/` and `/vizitare` |
| Evenimente → Evenimente (years 2004–2026) | Evenimente → `/evenimente` (2026), `/arhiva-evenimente` (2020–2025, links to the official pages). The pages for 2004–2019 are not filled in yet |
| Evenimente → Cataloage (2003–2026) | Evenimente → `/cataloage`, 136 PDFs as links |
| Artiști de la A la Z (eight pages) | Same label → `/artisti`, one page with a filter |
| Program | Vizitare → `/vizitare#program` |
| Taxe și tarife | Vizitare → `/vizitare#taxe`, `/vizitare#gratuit` |
| Personal muzeu | Muzeul → `/muzeul/personal` |
| Informații de interes public (11 items, one with 15 standards) | Same label, dropdown with the same 11 items → sections of `/informatii-publice`; documents, declarations, S.C.I.M. standards and careers are links to the official site |
| Contact | Same label → `/contact` |
| Tab: Expoziție temporară | Evenimente → `/evenimente/co-locuiri-marcel-marcu` |
| Tab: KineDok | Evenimente → `/kinedok` |
| Tab: Bienală | Evenimente → `/bienala-camil-ressu` |
| Tab: Noaptea Muzeelor 2026 | Evenimente → `/evenimente/noaptea-muzeelor-2026` |
| Footer: 112, e-consultare, SGG | `/informatii-publice`, last section |

## Where to change what

| To change | Edit |
| --- | --- |
| Hours, holiday days, prices, addresses | `content/globals/museum.json`. The short summary on the front page (`Visit` in `src/mav/Blocks.tsx`) repeats hours and ticket prices |
| Menu and footer columns | `content/globals/header.json` |
| A page, an event | `content/pages/<slug with / as -->.json`, `content/events/<date>-<slug>.json` |
| Colours, type, layout | `src/app/globals.css` |

## Open placeholders

- Closing date of the exhibition „co_locuiri”.
- A working phone number for the exhibition venue: the published one is suspended for now.
- Step-free access, parking, public transport, guided tours and group booking, last entry, hours on public holidays outside the winter list.
- Description of the permanent exhibition; works by each artist in the list.
- State of the works and opening date of the new building.
- Next KineDok edition, next „Camil Ressu” biennial, catalogues for 2025, events for 2004–2019.
- No upcoming event was published on 22 December 2026; the front page says so with the date.

## Differences between official pages

- Closing time: 16.30 on the „Program” page, 17.00 on the Ianchelevici poster (summer 2026). The „Program” page is used and `/vizitare` says so.
- Prices are headed „2025”. They are the newest published and are labelled that way. No rate is given for events with 30 to 60 people.
- The holiday list says only open or closed. „Open now” does not invent hours for those days.
- Str. Eroilor 6 is the curators' office on „Contact” and an administrative space on the front page. „Contact” is used.
- The front-page text is signed by the former director. The staff page names an interim manager, who is used here.
- The declarations page lists two deputy economic directors, the staff page one. The staff page is used.
- End dates of three exhibitions (Radu, Coman, Cocoș) and Meridianul Brâncuși are only on the posters or invitations.
- The biennial's opening hour differs within the same page, so it is left out.
- Two first names with swapped letters in the official artist list are written correctly here (Marius, Gheorghe).
- Six names appear twice in the official artist list; here once each (794 names).

## For the next site

- Placeholder boxes must accept links too: one printed the link as raw `[text](address)`. Search the built pages for `](`.
- A weekly table that marks „azi” must follow the holiday list, like „open now”.
- `Picture` in `src/mav/ui.tsx` takes `crop: [left, top, width, height]` from the media file and shows only that part of a linked picture. It removes baked-in margins and text on posters without a copy in git.
- Posters often hold the dates that the page text leaves out. Look at each one.
- `dates.ts` here knows days that are open without published hours, and legal holidays with nothing published.
- To run the test tools without loading the original site's photos, start the browser with `--host-resolver-rules=MAP <host> 127.0.0.1`.
- `public/images/harta-bloc-v3b.svg` is drawn from OpenStreetMap data. OSM still has the museum's old street address, but its point is on the right building.
- Changed copy in git: `public/images/distribuire.jpg` (share image, cropped and enlarged from a gallery photo).
