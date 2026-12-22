# tulcealibrary

Biblioteca Județeană „Panait Cerna” Tulcea. Romanian only. Official site: https://tulcealibrary.ro

## Traps and fixes

- **`(frontend)/not-found.tsx` is not used for `out/404.html`.** The export wrote Next's English "This page could not be found". Cause: `/_not-found` only reads `src/app/not-found.tsx` next to a root layout. Fix here: the `(frontend)` folder is gone and its files sit directly in `src/app/`. After the move, `tsc` reports stale paths from `.next/types` until the next build. Check with `grep -o '<title>[^<]*' out/404.html`.
- `scripts/build.sh` always overwrites `out/_headers` with a site-wide `noindex, nofollow`, so `public/_headers` has no effect. Deleted.
- `docs/privacy-policy.md` on `main` is Alacrity's privacy text and `src/utilities/structuredData.ts` holds Alacrity's address and phone. Both come along with every new site. Deleted here.
- Most of `src/` (block `Component.tsx` files, heros, collections, `payload.config.ts`) can be deleted once `RenderBlocks.tsx` no longer imports it. The build still passes with `withPayload` in `next.config.js`. `tsc` then shows only 2 errors, both already in `src/payload-types.ts`.
- Any new folder under `content/` works as a collection through `src/data/index.ts` with no registration (`content/sections`, `content/events` here). Each file needs a unique `id`.
- PDF addresses on the official site contain decomposed diacritics (`ț` as `t` + U+0326). Typing the name gives a 404: copy the `href` from the page and percent-encode it. Some hrefs are relative (`/wp-content/...`); prefix the domain or they become broken internal links.
- The user regulation, the 2025 tariffs and the 2026 projects are scanned PDFs without text. `pdftoppm -r 80 -png file.pdf out`, then read the images.
- The online catalogue (`https://tinread.tulcealibrary.ro/opac`) answered 403 to an automated request. It was not worked around: the site only links to it and has no search box. Open the link by hand once.
- Large heredocs in one shell call sometimes did not run at all. Write big files with the Write tool.
- Playwright's own browser download hung. `playwright-core` with `executablePath: '/usr/bin/brave'` works. Stop stray processes by PID only: other agents run the same commands.
- Serve `out/` with something that tries `<path>.html`, as Cloudflare does; `python -m http.server` does not.
- Load the `latin-ext` subset of any Google font, otherwise `ș` and `ț` come from another font.
- `src/app/globals.css` styles bare `a`, which beats the `:where()` colours in `site-menu.css` and turns menu links teal. The two `color: inherit` rules in the header block undo that.
- A dropdown with three groups and more than 30 links does not fit the two columns of `SiteMenu`: the last group landed outside the panel and could not be seen, while `menu-test.mjs` still passed. Three groups now get three columns. Look at the screenshots of the longest panel.
- Groups in a `linkGroups` block take an optional `id`, so the menu can point at one group.
- `scripts/webdev ship` can fail at `cf deploy` with "No authentication token found" after earlier publishes worked: the account's `cf` login was gone (`cf auth whoami` shows it). The commit is already pushed by then and the old version stays online. Someone has to sign in to `cf` again; then run `scripts/webdev ship` with no message.

## What to edit for what

- Hours, phones, floors, section text: `content/sections/*.json`. They feed the hours and the list of floors on the home page, `/sectii` and `/program`. `order` runs from the top floor down. The home page needs the slugs `imprumut-adulti` and `mediateca`.
- Events: `content/events/*.json`. `start` and `end` are ISO dates; `when` is the text shown. `openEnd: true` means no closing date was announced. The "Urmează / În desfășurare / Încheiat" label is worked out in the browser, so old events never look current.
- The first event on the home page: `featured` (an event slug) in the `homeEvents` block of `content/pages/home.json`. Change it when that event ends. The other cards are the newest events that have a picture.
- Navigation and footer columns: `content/globals/header.json`. An item has `href` or `children`; a child with its own `children` is a titled group, and its `href` is where the footer sends that title. Links to other sites are marked external automatically. `footer.json` holds only the social links. The required disclaimer is in `src/Footer/Component.tsx`.
- Yearly documents (budgets, balance sheets, procurement): the tables in `content/pages/informatii-publice.json`. Yearly project programmes: the last block of `evenimente.json`.
- Site name, catalogue address, official address: `src/utilities/siteMetadata.ts`.

Page shape:

    {"id": 1, "slug": "program", "title": "Program", "meta": {"title": "...", "description": "..."},
     "layout": [{"blockType": "pageHead", "title": "...", "lead": "..."}, {"blockType": "hoursTable", "title": "..."}]}

Text fields accept `[text](url)`, `**bold**` and `{{placeholder}}` instead of Lexical JSON.

## Reusable pieces

- `src/bjt/blocks.tsx` and `src/bjt/types.ts`: all blocks and their fields. The table block turns into labelled cards on phones using `data-label` and plain CSS.
- `src/bjt/ui.tsx`: `Rich` (inline marks), `A` (marks external links), `Photo` (two widths).
- `src/bjt/live.tsx`: event status and today's hours, rendered only in the browser because the pages are static. `isHoliday` knows the Romanian legal holidays, including the Orthodox Easter and Pentecost dates; any other Romanian site can use it.
- `src/Header/SiteMenu.tsx` and `site-menu.css`: the shared menu. Changed here: a link to a `#section` marks its group as current only when no other item links to the page itself.
- `src/app/globals.css`: plain CSS, no Tailwind classes.

## Image sources

All from tulcealibrary.ro. Files are in `public/images/`, records with alt text in `content/media/`.

| Files | Source page |
| --- | --- |
| 1, 2 | /expozitie-de-foaier-george-georgescu/ |
| 3, 4 | post "Zilele Bibliotecii 2026" (`source` in `content/events/zilele-bibliotecii-2026.json`) |
| 5, `public/og.jpg` | /institutie/istoric/istoria-bibliotecii-judetene-tulcea/ |
| 7, 8 | /institutie/compartimente-servicii/etaj-2/sectia-de-imprumut-carte-pentru-adulti/ |
| 9, 10, 11 | /institutie/compartimente-servicii/parter/sectia-de-carte-in-limbi-straine/ |
| 12 | /institutie/compartimente-servicii/etaj-2/mediateca-si-serviciul-pentru-nevazatori/ |
| 14, 15 | /institutie/compartimente-servicii/etaj-1/sectia-de-imprumut-carte-pentru-copii/ |
| 16 to 20 | posters, from the post in each event's `source` |
| `public/logo.png` | site header |

Left out on purpose: Ludotecă and slider photos with children, portraits, book covers, concert posters with performers' photos. Image 8 (dictionaries) comes from the adult lending page but illustrates the reading room. Image 11 is only 448 px wide.

## Menu

Original main menu, recorded on 22 December 2026: Acasă, Instituție, Informații de Interes Public, Servicii, Portal, Personalia, Colecții, Proiecte, Contact, up to four levels deep. A column on the home page, "Pagina utilizatorului", held the catalogue, the user regulation, hours, donations and similar links.

New menu, same order and names: Instituție, Informații de interes public, Servicii, Portal, Colecții, Proiecte, Contact, and one button, Catalog online.

| Original | New place |
| --- | --- |
| Acasă | the logo |
| Instituție > Istoric (history, Panait Cerna) | `/despre#istoric`, `/despre#panait-cerna` (the brochure is linked there) |
| Instituție > Viziune/Misiune/Obiective | `/despre#misiune` |
| Instituție > Legislație, Conducere, Programe, Rapoarte | official pages, also listed in `/informatii-publice#organizare` |
| Instituție > Organizare, with its sub-group of charts and staff lists | group "Organizare", official pages |
| Instituție > Compartimente, four floors | group "Compartimente și servicii": `/sectii#...`; Cabinetul de informatizare goes to the official page |
| Informații > Solicitare informații | `/informatii-publice#legea-544` |
| Informații > Bugete, Bilanțuri, Achiziții (over 40 yearly pages) | tables `#bugete`, `#bilanturi`, `#achizitii` on `/informatii-publice`, one link per year |
| Informații > the other entries | official pages |
| Servicii | `/servicii#gratuite`, `/servicii#tarife`; Program, Permis și împrumut, Copii și școli were added here |
| Pagina utilizatorului (home page column) | group inside Servicii |
| Portal (16 groups, most with one entry) | flat list with "Locuri" and "Comunitate"; five church pages at `/istorie-locala#biserici`, four Sfântu Gheorghe pages at `#sfantu-gheorghe` |
| Personalia | last group inside Portal, and `/istorie-locala#personalia` |
| Colecții | same entries; five stamp PDFs at `/colectii#filatelie` |
| Proiecte > Derulate | same group; Evenimente and the yearly programmes (from the old footer, `/evenimente#proiecte`) were added here |
| Contact | `/contact` |
| Old footer: Sponsori, E-Consultare, Fii pregătit, data processing procedure | `/despre`, `/informatii-publice`, `/confidentialitate` |

Personalia is not a top-level item because eight items and the button do not fit at 1024 px.

Dropped, because they are empty or lead nowhere on the official site: Studii, Buletin Informativ, Formulare tip, Venituri Proprii 2015, Subvenții 2015, Achiziții publice 2015 and 2016, Graficieni, Sculptori, Cărți cu Autografe și Dedicații, the parent page of Sfântu Gheorghe-Deltă, Proiecte > În Desfășurare, Model parteneriat. The empty page "Responsabil Legea 544/2001" became one line of text. The website search box was not rebuilt: there is no server.

## Style

- One family, Sofia Sans, for everything; headings are bold and teal. The condensed and serif fonts are gone.
- White background, teal from the logo for buttons, headings and footer, burnt orange only for dates, hours, floor labels, step numbers and placeholders. `--gap` is the one spacing value between sections.
- Home: foyer photo, title and two buttons under it, then today's hours. The balustrade drawing over the photo is gone.
- The building diagram became a list of sections by floor (`floors` block); the shelves chart on `/colectii` became a table; `pair` and `catalogBand` became `cards`.
- One coloured section per page at most: `"tone": "teal"` on a `steps` block, used only on the home page.
- The motif is the row of keyhole openings from the library's own staircase, once per page, on the top edge of the footer (one SVG background in `globals.css`).

## Review of the facts, 22 December 2026

Compared with the official pages: hours, phones and e-mails of all eight sections, all 2025 tariffs, founding years in the county libraries guide, dates and places of all events, articles 4 to 10 and 43 to 60 of the user regulation (enrolment, loans, fines), donations, legal deposit, 2026 clubs. All agreed except:

- "Câteva minute" for getting a card had no source. Removed.
- Several club descriptions said more or less than the 2026 programme. Rewritten from it.
- The home page showed normal hours on legal holidays. It now shows "Fără program afișat", as on weekends.
- `Sculptori` and the Sfântu Gheorghe-Deltă overview linked to empty official pages. Replaced or removed.
- The official George Georgescu announcement gives an opening day whose weekday does not match 2026; its photos date from May 2026. The site leaves the opening day out.

Not compared: the biography of Panait Cerna with its brochure, the rest of the regulation, and the contents of the linked PDFs.

## Open placeholders and contradictions in the source

- Weekend and public holiday hours are not published.
- 2026 tariffs: the newest published are for 2025.
- Days and hours of the children's clubs for 2026-2027.
- Closing date of "Un imn peste veacuri"; dates of "A doua piele"; holiday access to "Călătoriile seniorilor".
- Registration desk: ground floor in the regulation, children's lending section in the timetable.
- Internet: "free" on the section pages, 2 lei/hour after a free first hour in the 2025 tariffs.
- Data protection contact: the official contact page prints 0240 531 833 int. 32; every other page has 0240 513 833. The site uses 0240 513 833, int. 32.
- "Micul Armânici" is called "Micul Aromân" in the 2026 project programme.
- Loan extension: once in the regulation, at most twice on the free services page.
- Centrul pentru copii și tineret: floor 2 in the October 2026 announcement, floor 3 in the site menu.
- Ludotecă: ages 3 to 10 on its page, over 4 in the regulation.
- Service for the blind: 1998 on its page, 1999 in the history. The site uses 1998 on `/sectii`.
- Street number: 16A on the contact page (used), 20 on the history page.
- Collection sizes have no year. The county libraries guide dates from around 2006.
- Nothing is published about step-free access, parking or public transport.
- The institution's privacy policy text is needed for a final site.

## What the brief or AGENTS.md should say

- That `docs/` and `src/utilities/structuredData.ts` carry Alacrity data and must go.
- That the custom 404 needs `src/app/not-found.tsx`.
- Which browser to use for screenshots (`/usr/bin/brave` through `playwright-core`).
- That Tailwind and the Alacrity blocks are optional: replacing them was quicker than restyling them.

## Fixes after the independent check, 22 December 2026

- The poster of the Nocturna (2 October 2026) puts Centrul pentru copii și tineret on floor 2, the menu of the official site on floor 3. The note was only on `/sectii`; `floorNote` in `content/sections/` now shows it on the home page, `/sectii` and `/program`, and `/copii-si-scoli` has it in its table note.
- The home page says where the 330.000 figure and the collection sizes come from.
