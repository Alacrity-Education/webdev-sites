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
- Sofia Sans Extra Condensed needs `line-height` of at least .94 or `ț` and `Î` collide between lines. Load `latin-ext`, otherwise `ș` and `ț` come from another font.
- `scripts/webdev ship` can fail at `cf deploy` with "No authentication token found" after earlier publishes worked: the account's `cf` login was gone (`cf auth whoami` shows it). The commit is already pushed by then and the old version stays online. Someone has to sign in to `cf` again; then run `scripts/webdev ship` with no message.

## What to edit for what

- Hours, phones, floors, section text: `content/sections/*.json`. They feed the hours on the home page, the building diagram, `/sectii` and `/program`. `order` runs from the top floor down. The home page needs the slugs `imprumut-adulti` and `mediateca`.
- Events: `content/events/*.json`. `start` and `end` are ISO dates; `when` is the text shown. `openEnd: true` means no closing date was announced. The "Urmează / În desfășurare / Încheiat" label is worked out in the browser, so old events never look current.
- The large event on the home page: `featured` (an event slug) in the `homeEvents` block of `content/pages/home.json`. Change it when that event ends.
- Navigation and footer: `content/globals/header.json` `{items:[{label,href}]}`, `footer.json` `{columns:[{title,links}],social:[...]}`. The required disclaimer is in `src/Footer/Component.tsx`.
- Site name, catalogue address, official address: `src/utilities/siteMetadata.ts`.

Page shape:

    {"id": 1, "slug": "program", "title": "Program", "meta": {"title": "...", "description": "..."},
     "layout": [{"blockType": "pageHead", "title": "...", "lead": "..."}, {"blockType": "hoursTable", "title": "..."}]}

Text fields accept `[text](url)`, `**bold**` and `{{placeholder}}` instead of Lexical JSON.

## Reusable pieces

- `src/bjt/blocks.tsx` and `src/bjt/types.ts`: all blocks and their fields. The table block turns into labelled cards on phones using `data-label` and plain CSS.
- `src/bjt/ui.tsx`: `Rich` (inline marks), `A` (marks external links), `Photo` (two widths), `Balustrade` (SVG of the foyer stair over the hero photo).
- `src/bjt/live.tsx`: event status and today's hours, rendered only in the browser because the pages are static.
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

## Open placeholders and contradictions in the source

- Weekend and public holiday hours are not published.
- 2026 tariffs: the newest published are for 2025.
- Days and hours of the children's clubs for 2026-2027.
- Closing date of "Un imn peste veacuri"; dates of "A doua piele"; holiday access to "Călătoriile seniorilor".
- Registration desk: ground floor in the regulation, children's lending section in the timetable.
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
