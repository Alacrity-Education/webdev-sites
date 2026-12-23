# mavgl: findings

Site: https://mavgl.webdev.alacrity.ro, branch `site/mavgl`. Source: https://mavgl.ro, read on 22 December 2026. 13 pages, 11 event pages and the 404 page. Romanian only, like the original.

## Menu

The original has two menus: a bar at the top and a permanent column on the left, plus four floating tabs. Here there is one bar.

| Original | Here |
| --- | --- |
| Acasă (bar and column) | Logo → `/`; its long text is on `/muzeul` and `/muzeul/colectia`; the holiday programme is on `/` and `/vizitare` |
| Evenimente → Evenimente (years 2004–2026) | Evenimente → `/evenimente` (2026), `/arhiva-evenimente` (2020–2025, links to the official pages). |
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

## Questions for the museum

- When does the exhibition „co_locuiri” close?
- Which phone number should be given for the exhibition venue?
- Is there step-free access, parking and public transport, how are guided tours and groups booked, when is last entry, and what are the hours on public holidays outside the winter list?
- How should the permanent exhibition be described, and which works should be shown for each artist?
- What is the state of the works, and when does the new building open?
- When are the next KineDok edition and the next „Camil Ressu” biennial? Can the museum send the catalogues for 2025 and the events for 2004–2019?
- Which events are planned next?
- What is the rate for events with 30 to 60 people?

## Sources used

- Closing time: the „Program” page.
- Prices are labelled „2025”, as their heading says.
- For the days of the holiday list, „open now” gives no hours.
- Address: the one on „Contact”.
- Manager and deputy economic director: the staff page.
- End dates of the exhibitions Radu, Coman, Cocoș and Meridianul Brâncuși come from the posters and invitations.
- The opening hour of the biennial is not shown.
- The artist list has 794 names, each once.

## For the next site

- Placeholder boxes must accept links too: one printed the link as raw `[text](address)`. Search the built pages for `](`.
- A weekly table that marks „azi” must follow the holiday list, like „open now”.
- `Picture` in `src/mav/ui.tsx` takes `crop: [left, top, width, height]` from the media file and shows only that part of a linked picture. It removes baked-in margins and text on posters without a copy in git.
- Posters often hold dates. Look at each one.
- `dates.ts` here knows days that are open with unknown hours, and legal holidays with an unknown state.
- To run the test tools without loading the original site's photos, start the browser with `--host-resolver-rules=MAP <host> 127.0.0.1`.
- `public/images/harta-bloc-v3b.svg` is drawn from OpenStreetMap data. OSM still has the museum's old street address, but its point is on the right building.
- Changed copy in git: `public/images/distribuire.jpg` (share image, cropped and enlarged from a gallery photo).
