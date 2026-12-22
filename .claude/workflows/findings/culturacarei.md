# culturacarei: findings

Site: Centrul Cultural Carei, Romanian at `/`, Hungarian at `/hu`. 8 pages and 28 events per language.
Source: https://www.culturacarei.ro/ , read on 22 December 2026.

## How this branch is built

The template's block system (`content/pages`, `src/blocks`, `src/Header`, daisyUI, Payload config) was deleted.
The site is plain React components and one stylesheet, which made a separate identity quicker than restyling
blocks, and brought `npx tsc --noEmit` from 16 errors to 0.

| To change | Edit |
|---|---|
| An event | `content/events/<id>-<slug>.json`, one file for both languages |
| Page text | `src/site/pages/<Page>.tsx`; facts shared by several pages (opening hours, prices, clubs) in `src/site/pages/copy.ts` |
| Menu and footer columns (one tree, both languages) | `NAV` in `src/site/nav.ts` |
| Addresses of pages, contact details, venue and month names | `src/site/i18n.ts` |
| Colours, type, layout | `src/site/site.css` (colours are variables at the top) |
| Fonts, `<html>` | `src/site/components/Shell.tsx` |
| Titles, descriptions, social image | the `pageMeta(...)` call in each `src/app/**/page.tsx`; helper in `src/site/meta.ts` |

Kept from the template: `src/data/index.ts` (the JSON reader; only its Payload types were removed), `scripts/`, `next.config.js`.
`next.config.js` works without `src/payload.config.ts`.

### Event file

    { "id": 752, "slug": "tren-de-placere", "_status": "published",
      "title": {"ro": "", "hu": ""}, "sub": {"ro": "", "hu": ""},
      "kind": "teatru | muzica | film | copii | familie", "lang": ["ro", "hu"],
      "venue": "teatru | deak | centru | castel | thermalis", "by": {"ro": "", "hu": ""},
      "sessions": [{"at": "2027-01-15T18:00+02:00", "end": "optional", "note": {"ro": "", "hu": ""}}],
      "status": "anulat | amanat (optional)", "price": {}, "duration": 50, "age": {}, "tickets": {},
      "lead": {}, "body": {"ro": [""], "hu": [""]}, "credits": [[{"ro": "Regia", "hu": "Rendező"}, "Name"]],
      "published": "2026-12-15" }

- `id` is the article number in the official site's address.
- `at` needs the offset: +02:00 in winter, +03:00 from the last Sunday of March to the last Sunday of October.
- There is no picture field. Cards show the date (`EventDate` in `src/site/components/EventCard.tsx`); the event page shows a photograph of the venue (`VENUE_PHOTOS` in `src/site/content.ts`), or the date where there is none (Castelul Károlyi, the thermal baths).
- `when` replaces the list of dates and `span` the card date, for programmes lasting several days.

## Reusable pieces

- One root layout per language, so `<html lang>` is right without a script: `src/app/(ro)/layout.tsx`, `src/app/(hu)/layout.tsx`, both calling `Shell`.
- Language switch that leads to the same page: `ROUTES` in `src/site/i18n.ts` and `twin()` in `src/site/components/Header.tsx`.
- `src/site/components/Status.tsx`: `Status` ("Urmează" / "Încheiat") and `Until`. They recompute in the browser, so a static page stops presenting an event as current once it is over, without a rebuild. After the last event the home page falls back to a general headline.
- `src/site/components/Archive.tsx`: list by year with filters; shows everything without JavaScript.
- `src/site/components/Pic.tsx`: `<img>` with two sizes, taken from `sizes.small` in the media file.
- `Add to calendar` as a `data:` link: `src/site/pages/Event.tsx`.

## Traps

- **404 with several root layouts.** Next ignores `(ro)/not-found.tsx` for the export and writes its bare default as `out/404.html`. Fix that needs no config change: a normal page at `src/app/(ro)/404/page.tsx` re-exporting it; it becomes `out/404.html`. Check with `grep '<html' out/404.html`.
- `scripts/build.sh` needs `out/index.html`, not `content/pages/home.json`, whatever its error message says.
- `scripts/add-image.mjs` makes one 1920 px file only. The `-800.webp` copies and `sizes.small` were made afterwards with `sharp`; do the same for any new image over 1000 px wide. `scripts/` itself may not be changed. `altHu` in the media file is this site's own field.
- The shell here is zsh: unquoted `--include=*.ts` fails, and `a(){...}` fails if `a` is an alias. Put longer scripts in a file and run them with `bash`.
- Fonts: check ș ț ă and ő ű before choosing. Elsie, Federo and Philosopher lack some of them; Yeseva One, Gloock, Forum, Young Serif and Alegreya Sans have all. Both `latin` and `latin-ext` subsets are needed.
- A 2x2 grid of images inside `aspect-ratio` needs `minmax(0, 1fr)` rows, otherwise the pictures' own heights push it out of shape.
- `shot.mjs` turns animations off. To test expiry use Playwright's `page.clock.setFixedTime`.

## Reading the source

- The official list page (`/evenimente.html`) has 30 events, and the full text is only in each event's page. Some addresses contain ș, „ or |, so percent-encode them. Pages contain cut UTF-8 characters: decode with `errors='replace'`.
- Many notices already contain a Hungarian version after the Romanian one: use it before translating.
- Posters carry facts missing from the text (director, author, price).
- The cast of "Tren de plăcere" is only on its poster and may include minors, so the page names the director only.
- The club poster (`/images/banner1.jpg`) lists seven clubs as free. The guitar club is known only from event notices, so its price is not confirmed; the page says so. The poster also has the instructors' own phone numbers: do not copy them.

Differences found and what was used:

- "Ioana Daboj", "Vincențiu Grama" in the text; "Ioana Dajbog", "Vicențiu Grama" on the theatre's poster. Poster used.
- "Schilodul din Inishmaam" → Inishmaan. "Gall Joszef" → Gaál József. "Metamofoze" → Metamorfoze.
- Ticket office: 09–15 (13 November 2026) against 12–16 (spring 2026). The newest is shown, with a note to phone first.
- "Luceafărul" of 24 April 2026: the Romanian notice says postponed to autumn, the Hungarian one says cancelled for low interest. Both are stated.
- The institution uses both "Művelődési Központ" and "Kulturális Központ". The first is used, as in its own menu and latest notices.

## Images

All from the official site; none is hotlinked. Files in `public/images/`, records in `content/media/`.

| Ids | What | Source page |
|---|---|---|
| 1–7 | Theatre façade and hall | /teatrul-carei.html |
| 8–10 | Courtyard | / (slider) |
| 11–13 | Flauto Dolce, Sárik Péter Trio, still life | /galerie-foto.html (published March 2016) |

- The four-petal mark was redrawn as SVG from `/images/logo.jpg` (`src/site/components/Mark.tsx`).
- No event poster is on the site. The first version showed 15 (media 14–28); the second pass deleted the files, the records and the `poster` field, because the partner theatres' posters need a permission we do not have. The centre's own two (carols, Active Holiday) went too, so that every event has the same card. They remain in this branch's git history.
- Also left out: photos of clubs (recognisable children) and the circles poster, which lists instructors' personal phone numbers. Only the institution's numbers are on the site: 0261 865 006 and 0742 021 668.

## Open placeholders (marked "De completat" / "Kiegészítendő" on the page)

- Dates of the three 2026–2027 subscription shows.
- Club timetable and groups for 2026–2027; the club list comes from an undated poster.
- Year the theatre reopened, restoration details, current number of seats.
- Access for people with disabilities, parking, social media addresses.
- Management, staff and public-interest documents.
- Hungarian texts for events 737, 741, 744, 746, 750, 751, 752 and for all institutional pages are our translation and need a native reader.

## What the brief or AGENTS.md should say

- AGENTS.md describes only the block system. Say that a site may replace it with its own components, and what must stay: `scripts/`, `src/data`, `next.config.js`, `out/index.html`, `out/404.html`.
- For a site in two languages, point to the root-layout pattern and the 404 fix above.

## Checks that were run

- `shot.mjs` over all 72 pages: no broken images, failed requests or sideways scrolling at 375 and 1440 px.
- Contrast of all text on 10 page types measured in the browser: nothing under 4.5:1.
- Menu, language switch, filters and event expiry (clock set to 20 January 2027) exercised with Playwright.
- A large photo above the fold can be missing from a screenshot although it loads: `decoding="async"` lets the page paint before it. `Pic` uses `sync` when `eager` is set.
- Second check (22 December 2026): all event facts compared again with the notices and posters; 73 live pages for contrast, footer notice, noindex and alt text; keyboard focus on 30 stops.
- A notice says what was planned. Write "was announced" or "ticket holders were asked to", not that it happened, unless a later notice confirms it.
- `menu-btn` closes in an effect after navigation: wait about a second before reading `aria-expanded` in a test.
- The first publish through the queue was live within the 9 minutes that `waitlive.sh` allows.

## Second pass: menu

Original tree (two levels, bilingual labels, no Hungarian version) and where each item went:

| Original item | Here (Romanian, Hungarian) |
|---|---|
| Evenimente/Események | dropdown "Evenimente" / "Események"; its page is the first link, "Ce urmează" / "Közelgő események": `/program`, `/hu/musor` |
| - Arhivă evenimente/Események archívuma (a gallery of three 2016 photos) | "Arhivă evenimente" / "Eseményarchívum": `/program#arhiva`, `/hu/musor#archivum`, the 27 past events. It links to the official event list for earlier years and to the three photos, at `/despre#fotografii`, `/hu/rolunk#fenykepek` |
| Despre noi/Rólunk (the theatre's history) | dropdown "Despre noi" / "Rólunk": "Centrul Cultural" `/despre`, `/hu/rolunk`; "Teatrul Municipal" `/teatrul`, `/hu/szinhaz` |
| Cercurile Centrului Cultural/A Művelődési Központ szakkörei | dropdown "Cercuri" / "Szakkörök", shortened to fit; first link "Toate cercurile" `/cercuri`, `/hu/szakkorok` |
| - the same label again, same page | replaced by the eight clubs, each an anchor on that page, and "Cum te înscrii" |
| Contact/Kapcsolat | plain link: `/contact`, `/hu/kapcsolat` |
| Footer: Evenimente (wrong target), Arhiva evenimente, Cercurile, Contactați-ne | the same groups as footer columns |
| Footer: Termeni și condiții, Confidențialitate (both empty) | dropped; `/despre-propunere` says what data this site uses |
| Header: search box | dropped, no server; the archive has filters by kind and language |
| Header: four social links to `#` | dropped, no address known; marked placeholder on the contact page |
| Contact form | external link to the official form, from the contact page |

Added to the closest group: "Abonamente 2026–2027" under Evenimente.

- `Group` in `src/site/components/Header.tsx` is the dropdown. A button opens it and the group's page is the first link inside, so touch and keyboard reach it. Pointing with a mouse opens it as on the original; a click after that keeps it open instead of closing it (`hovering`).
- On a phone the first Escape closes the open list, the second closes the menu. That works because the list listens on `document` and stops the event before it reaches `window`, where the menu listens.
- Links to an anchor on the same page do not change the path, so each link closes the menu itself.
- The breakpoint, 860 px, is in two places: `isWide()` in `Header.tsx` and `site.css`.
- `src/site/components/Ext.tsx` marks every link that leaves the site: an arrow, and words for screen readers.

## Second pass: style

- Removed: display serif, petal-shaped photos and buttons, sage background, per-kind colours, gable drawing over the footer, poster wall, photo mosaic, sticky columns, opening animation.
- Kept: one family (Alegreya Sans), one red, one dark footer, white and one tint, one radius (`--radius`), one button, one card (`.card`), one first screen (`Hero.tsx`, used by the home and theatre pages). Every page is built from `.sec`, `.split` and `.cards`.
- The petal is the only ornament: beside the names of the clubs, on the home and clubs pages.
- A date block on each card replaces pictures: red while the event is ahead, pale after. It changes in the browser, like `Status`.
- Two columns with `minmax(0, auto) minmax(0, 1fr)` squeezed names to one letter per line at 375 px (`.credits`; also in the first version, missed by the overflow check). Test for text boxes under 40 px wide and over 90 px high.
- Checks: 72 pages at 375 and 1440 px without problems; contrast, squeezed text, phone numbers and unmarked external links on all of them; dropdowns by mouse, keyboard and touch at 1440, 1024 and 375 px in both languages.
