# ccsiasi: Casa de Cultură a Studenților Iași

Source: https://www.ccsiasi.ro/ (read 2026-12-22). Live: https://ccsiasi.webdev.alacrity.ro

## How this site is built

The Alacrity blocks were not reused. Pages are JSON lists of small custom blocks, plus three collections of its own.

- `src/blocks/RenderBlocks.tsx`: `blockType` to component. Every block draws its own full-width `<section>`; there is no wrapper margin. An unknown `blockType` fails the build.
- `src/blocks/ccs/`: `Heroes` (`homeHero`, `pageHero`), `ClubCards`, `Agenda`, `Halls` (`hallCards`, `hallList`), `Visit` (map and contact), `Text` (`prose`, `callout`, `textCards`, `names`, `rows`, `people`, `docs`, `courses`).
- `src/components/SiteMenu/`: the shared menu component and its CSS. `src/Header/Component.tsx` and `src/Footer/Component.tsx` both read `header.json`.
- `src/components/ccs/content.ts`: types and readers for the collections. `ui.tsx`: `Section`, `Card` (with `ClubCard`, `EventCard`), `Picture` (photo, or a drawing from the logo), `Photo` (srcset), `A` (internal link, or external with an arrow), `Rich` (only `[label](href)`), `Missing` (visible "De completat" note). `Shell.tsx`: the `<html>` shared by the layout and the 404.
- `src/app/(frontend)/cluburi/[slug]/page.tsx`: one page per club.
- `src/app/(frontend)/globals.css`: rewritten; daisyUI is gone, classes are plain CSS with tokens at the top.
- The old block and hero folders remain in `src/` because `payload.config.ts` imports their `config.ts`. Nothing renders them.

What to change for what:

| Change | File |
| --- | --- |
| Club text, photos, links | `content/clubs/<id>-<slug>.json` |
| Add an event | `content/events/<id>-<slug>.json`; `start` and `end` are ISO dates |
| Hall | `content/halls/<id>-<slug>.json`; which halls and clubs the home page shows is set in `content/pages/1-home.json` |
| Menu and footer columns | `content/globals/header.json` |
| Contact details, disclaimer | `content/globals/footer.json` |
| Public documents | `content/pages/9-informatii-publice.json` (permanent), `11-noutati.json` (announcements) |
| "De completat" note on a club page | `placeholder` in the club's file; without it a default text about timetable and fees is shown |
| "Checked on" date in the events notice | `CHECKED` in `src/blocks/ccs/Agenda.tsx` |
| Audience and secretariat hours, map labels | `src/blocks/ccs/Visit.tsx` |

Upcoming and past events are split by the build date, so an event moves to the archive only at the next build.

## JSON shapes that worked

New collections need no registration: `src/data/index.ts` reads any folder under `content/`, by `id`, with `_status: "published"`. TypeScript needs a cast (`collection as 'pages'`).

    {"id": 9, "slug": "gaudeamus", "title": "...", "start": "2025-03-25", "end": "2025-04-10",
     "dateText": "25 martie – 10 aprilie 2025", "place": "...", "summary": "...",
     "image": {"$ref": "media/36"}, "clubs": [{"$ref": "clubs/5"}], "source": "https://...", "_status": "published"}

    {"blockType": "callout", "heading": "...", "text": "...", "links": [{"label": "...", "href": "/..."}], "placeholder": "..."}

`depth` matters: a page that references a club that references media needs `depth: 3`; the default 2 leaves bare ids.

## Menu

Rebuilt in the second pass from the official site's own menu. Original top level: Acasă, Despre noi, Cluburi, Evenimente, Informare publică, Noutăți, Contact, Înscrieri, Live; flyouts up to four levels.

| Original | Here |
| --- | --- |
| Acasă | the logo |
| Despre noi | `/despre` |
| Cluburi > Colaboratori (Hometown, Tazu Dance, Petran Music School) | heading "Colaboratori" with the three club pages; its own page is empty on the original |
| Cluburi > the other eight clubs, in the original order | heading "Cluburile casei", `/cluburi/<slug>`; "Toate cluburile" added |
| Evenimente and its past events | `/evenimente` and `/evenimente#<slug>` under "Au avut loc", in the original order; Gaudeamus 2025 added, missing from the original dropdown |
| Evenimente > Student Invest and Family Start loans | not an event: external link on `/noutati` |
| Informare publică > Conducerea CCS and its four pages | `/informatii-publice#conducerea-ccs`; audience hours are `/contact#audiente` |
| Informare publică > Alte informații > Săli and the nine halls | `/sali`, `/sali#<slug>`; also on the home page |
| Informare publică > Alte informații > Tabere studențești | `/tabere-studentesti` |
| Informare publică > Alte informații: salaries, procurement, SCMI, budgets 2016–2020, cultural actions | `/informatii-publice#alte-informatii`, external links |
| Informare publică > Legislație (6), Regulamente (4), Descarcă cerere (2 forms) | `/informatii-publice#legislatie`, `#regulamente`, `#descarca-cerere`, external links |
| Noutăți | `/noutati`: recent announcements, link to the full official list |
| Contact | `/contact` |
| Înscrieri | `/inscrieri`, the one highlighted button |

Merged or dropped:

- Live: dropped, `live.ccsiasi.ro` did not respond.
- Legislație, Regulamente, Bugete, Colaboratori: empty container pages on the original, now headings.
- "Alte informații" and "Acțiuni culturale" hub pages: they only repeat menu entries, so the entries are linked directly.
- Săli and Tabere studențești moved up one level, before "Alte informații", because a dropdown here has one level.
- "Despre acest prototip" is ours and is linked only from the footer notice.

## Style

Second pass, simplified:

- First screen: the building's photo, the name and two buttons. The five framed photos under a yellow title, the "Eu vreau să…" table, the halls drawn to scale, the overlapping red box, the striped photo mask and the date tiles are gone. The home page shows eight clubs, three past events and three halls as cards; the hall areas are on the cards.
- One family at normal width (Archivo without its width axis). Blue `#00577b` from the logo for titles, tiles, inner page headers and footer; red `#c4161c` only for the main button; yellow only on "De completat".
- One card, one box, one row list, one bullet list, one section padding, two button styles. `globals.css` went from 1,494 to about 670 lines.
- One motif: the drawings from the logo, only on tiles where a photo is missing.

To reuse: `Section` + `Card` in `ui.tsx`, and the rule that two white sections in a row share one padding.

Limits: the building photo is 1440×460 px, the largest published, so it is slightly enlarged on wide screens.

## Traps

- **404 page.** `src/app/(frontend)/not-found.tsx` never reaches `out/404.html`: the only root layout is inside a route group, so Next exports its own English 404. Fix used here: `experimental.globalNotFound: true` in `next.config.js` and `src/app/global-not-found.tsx`, which must render its own `<html>`. Every site made from this template needs it. Check with `grep -o '<title>[^<]*' out/404.html`.
- **Language.** `lang="en"` is hard-coded in the template's `layout.tsx`.
- **Romanian letters.** Load the `latin-ext` subset as well as `latin`, or ș, ț and ă fall back to another font.
- **Alacrity leftovers outside `content/`**: `src/utilities/siteMetadata.ts`, `structuredData.ts`, `src/Footer/Component.tsx` (watermark), `src/Header/Component.client.tsx` (aria-label), `src/components/PageLoader` and `Logo` (raven), `public/_redirects`, `favicon.*`, `logo.png`, `website-template-OG.webp`. Verify with `grep -rli "raven\|airbox\|cms.alacrity" out`.
- **Posts.** Delete `src/app/(frontend)/posts` when the site has no posts; otherwise a template page is published.
- **Large SVG paths in React** are written twice in each page (HTML and page data). Moving the logo and drawings to `public/ccs.svg`, used through `<use href="/ccs.svg#id">`, cut the home page from 363 KB to 230 KB. CSS variables and `currentColor` still work through `<use>`.
- **`scripts/add-image.mjs`** makes one 1920 px file and no smaller copies. `tools/add-image.mjs` also writes 480 and 960 px copies into `sizes`, used by `Photo`; use that one here. `scripts/` must stay identical to `main`, because the publishing agent refuses branches that change it.
- **`sizes` for cropped photos.** With `object-fit: cover`, a wide panorama in a tall box is drawn much wider than the box, and `sizes="100vw"` picks a copy that is far too small (the 480 px copy of the building was blurred on phones). `Photo` takes `crop` (the box's width / height) and corrects `sizes`; `HomeHero` sets it by hand.
- **Screenshots.** No Chromium here; Firefox works: `firefox --headless --no-remote --profile $(mktemp -d) --window-size=375,812 --screenshot out.png <url>`. The window size is the page viewport, so a large height gives a full page. Images with `loading="lazy"` may be blank in such shots; that is the screenshot, not the page. The same happened in full-page Chromium shots; scroll and take viewport shots before calling an image broken.
- **Local preview of `out/`** needs a server that maps `/cluburi` to `cluburi.html`; plain `python -m http.server` does not. Use port 0 and read the chosen port: common ports are taken on this shared machine.
- **potrace on a small logo.** Take the largest copy the institution published (here a 1600 px poster, logo about 530 px wide), upscale 10 to 16 times, blur slightly, threshold, then trace. The logo file on the site is only 143 px wide.

## Reusable parts

- `Photo` plus `tools/add-image.mjs`; `Section` and `Card`; `Missing`; `Shell` plus `global-not-found.tsx`.
- `public/harta-ccs.svg` under labels in `Visit.tsx`: a static street map drawn from OpenStreetMap data (`https://api.openstreetmap.org/api/0.6/map?bbox=...`), no map library and no third-party requests. Keep the ODbL credit. The Overpass server returned 502; the main API worked.

## Facts to know about the source

- The official site lists no event after "Gaudeamus" 2025, so the events page says that nothing upcoming is announced and dates everything else.
- Scanned PDFs hold facts the pages lack: `raport-activitate-2024.pdf` lists 47 cultural actions. Render with `pdftoppm` and read them as images; `pdftotext` returns nothing.
- Posters sometimes carry the start time that the page text omits ("Epopeea dansului", 19:00).
- `live.ccsiasi.ro` did not answer. The site address given for the Petran guitar club does not resolve, so it is not linked.

Disagreements in the source, and what this site does:

| Subject | Sources | Here |
| --- | --- | --- |
| Director | "Conducerea CCS", "Program audiență" and the June and July 2026 notices name three different people | roles and hours only, marked "De completat" |
| Ministry | the 2024 report and the 2026 letterhead name different ministries | both stated, with their dates |
| Tazu Dance groups | the timetable and the sign-up form on tazudance.ro give different rooms and hours for the children's groups | days, fees and the adult group only, with a link to the timetable |
| Sala Aurel Luca | 50 seats in the list, about 53 on its page | both stated |
| Art East 2024 venue | Grădina Palas on the poster, Palatul Culturii in the text | both stated |
| 0232 276 240 | phone on the site, fax on the letterhead | both stated |
| Mărțișoare folclorice | "20 martie", no year | 2024, from the upload folder and the 2024 report |
| Spelling of names | "Urscahi", "Ionid", "Atonesei", "Ion Petru Culianu" | Ursachi, Ioanid, Antonesei, Ioan Petru Culianu |

## Found by the check

- **Read `/noutati` in full before writing that something is missing.** The first version said the 2026 camp calendar was not published. It is on `https://www.ccsiasi.ro/noutati` with the seat allocation and the application form, all scans (`pdftoppm`, then read as images). The `/tabere-studentesti` page of the official site stops at 2022.
- **Follow each club's own site before marking its timetable or fees as missing.** `https://tazudance.ro/#orar` and `#abonamente` have both. `theskydance.ro` announces a move to `https://theskyshow.ro/`; its old course pages still show pandemic-era prices, so they were not used.
- **File names with combining accents.** The 2026 application form has `a` + U+0306 in its address. Copy the `href` from the page and keep `%CC%86`; typing `ă` (`%C4%83`) gives a 404.
- **Overflow, contrast and image check in one go.** Open any page of the site in a browser, then load every page in same-origin iframes at 320, 375, 768 and 1440 px and read `scrollWidth`, `naturalWidth` and computed colours. Start it without awaiting it and poll `window`, because a preview evaluation stops after 15 s. The map label is reported as low contrast because the script does not see the SVG rectangle behind it.

- **`cf` login can expire on a publishing account.** `scripts/webdev ship` then pushes and builds but stops at `cf deploy`. Check `cf auth whoami`, and ask the other account as AGENTS.md describes. Do not use the temporary account that the error message offers.

## Image sources

All from the institution's own site, files under `https://www.ccsiasi.ro/wp-content/uploads/`. Page, then images made from it:

| Source page | Images in `public/images/` |
| --- | --- |
| `/` | 3-doina-sir, 17-cladire-flori, 18-sala-gaudeamus |
| `/doina` | 1-doina-hora, 2-doina-ansamblu |
| `/the-sky` | 4-sky-rosu, 5-sky-umbrele (cropped above the audience), 6-sky-tirol |
| `/xl` | 7-teatru-legati, 8-teatru-scena, 9-teatru-maini |
| `/fabrica-de-voluntari` | 10-folk-n-iasi, 11-rock-n-iasi |
| `/conceptart` | 12-concept-atelier, 13-concept-desen |
| `/r-oschanitzky` | 14-oschanitzky-scena |
| `/trupa-hometown` | 15-hometown |
| `/despre-noi` | 16-cladire-fatada |
| `/sali-inchiriat/...`, `/sala-foaier`, `/sala-moldavia` | 19 to 35 |
| `/gaudeamus2025` | 36-afis-gaudeamus-2025; the logo and drawings in `public/ccs.svg` were traced from the portrait version of this poster on `/` |
| `/gaudeamus-2024` | 37-afis-gaudeamus-2024 |
| `/spectacol-de-dans-epopeea-dansului-2` | 38-afis-epopeea |
| `/tabara-de-creatie-conceptart-purple-experience` | 39-afis-conceptart |
| `/concert-de-jazz-richard-oschanitzky-85-2` | 40-afis-jazz |

Not used: Petran Music School photos (recognisable children), Petran guitarist photo (photographer's mark, unclear credit), Tazu Dance poster (a mobile number on it), Art East poster (model photo). Clubs and events without a usable photo get a blue tile with a drawing from the logo: set `glyph` in the file.

## Open placeholders

- Upcoming events, with dates.
- Timetable, fees and enrolment periods of each club, except Tazu Dance (timetable and fees are on its own site) and The Sky (course format only).
- Hall rental fees and conditions; floor area of Sala Aurel Luca.
- Name of the current director. (The secretariat's hours, Monday to Friday 8:00–16:00, are on the official page `/transparenta/descarca-cerere`; the first version wrongly said they were not published.)
- 2027 calendar for the student camps (the 2026 one is on the site).
- Usable photos for Tazu Dance, Clubul de chitară Petran, Petran Music School, Junimea Studențească, and a larger one for Richard Oschanitzky.

## What the brief or AGENTS.md should have said

- That the template's 404 page is not the one exported (see Traps).
- Which files outside `content/` still carry Alacrity's name.
- That `out/` can be checked with Firefox, and that lazy images can be blank in those shots.
- To check the news page and the clubs' own sites before writing "not published".
- What to do when the official site announces no current events: here, say so with the date it was checked and show past events with full dates.
