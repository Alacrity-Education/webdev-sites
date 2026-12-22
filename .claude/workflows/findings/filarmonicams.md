# filarmonicams: findings

Site: https://filarmonicams.webdev.alacrity.ro, branch `site/filarmonicams`. Official site: http://www.filarmonicams.ro (programme read on 22 December 2026).

## What this branch changed in the template

- The block system, CMS client, Tailwind and daisyUI, `content/`, `public/`, `docs/` and the test configs were removed; `src/` is new. `package.json`, the lockfile, `scripts/` and `.env` are untouched, so the unused dependencies stay and the linked `node_modules` keep working.
- `postcss.config.js` must stay with `plugins: {}`. If it is deleted, Next looks for a config further up.
- Two root layouts, `src/app/(ro)/layout.tsx` and `src/app/(hu)/layout.tsx`, give each language its own `<html lang>`. With two root layouts there is no place for a normal `not-found.tsx`: use `src/app/global-not-found.tsx` with `experimental.globalNotFound: true` in `next.config.js`. That is what writes `out/404.html`, which the publish step requires.
- Pages come from two optional catch-all routes: `src/app/(ro)/[[...path]]/page.tsx` and `src/app/(hu)/hu/[[...path]]/page.tsx`. All paths, in both languages, are in `src/site/routes.ts`. Titles, descriptions and alternates are in `src/site/render.tsx`.
- `scripts/build.sh` writes `out/_headers` with the noindex header, so no `public/_headers` is needed.

## What to change for what

| Change | File |
| --- | --- |
| Add or edit a concert | `content/concerts/<YYYY-MM-DD-HHMM>.json` (one file per concert, picked up by the build) |
| Date the programme was read | `PROGRAMME_AS_OF` in `src/views/Concerts.tsx` |
| "On stage in January 2027" lists | the heading and month filter in `Ensemble`, `src/views/About.tsx` |
| Page lead that names the months | `src/views/Concerts.tsx` |
| Prices | `content/prices.json` |
| Phones, addresses, people | `content/contact.json`; the phone numbers in running text are in `src/views/Tickets.tsx` and `Concert.tsx` |
| News, festivals, members | `content/news.json`, `content/festivals.json`, `content/rosters.json` |
| Long texts | `content/text/{about,ensembles,education,gallery}.json` |
| Menu and footer groups, both languages | `src/site/menu.ts` |
| Public-interest documents (page, menu, footer) | `content/public-info.json` |
| Interface words | `src/site/strings.ts` |
| Colours, type, layout | `src/app/globals.css` (tokens at the top) |

Concert shape that works:

```json
{ "id": "2027-01-14-1900", "date": "2027-01-14", "time": "19:00", "type": "vocal", "hall": "mare",
  "poster": "/images/afise/<file>.webp", "programPdf": "https://...", "priceLei": "50 / 40", "onSale": true,
  "ro": { "title": "", "performers": [{ "role": "Dirijor", "names": ["Name, instrument"] }], "program": ["Composer: work"], "note": "", "context": [] },
  "hu": { "title": "", "performers": [], "program": [] } }
```

- `type`: simfonic, vocal, opera, cameral, recital, coral, educativ, eveniment. It sets the label and the filter. `hall`: mare, mica, or alt with `venue`.
- `"status": "cancelled"` strikes the title, removes the ticket button and shows a notice. An empty `program` shows the marked placeholder.
- `"Composer: work"` is split at the first colon; the list card then shows only the composers. A line without a colon is shown whole.
- `poster`, `programPdf`, `priceLei`, `onSale` are optional. Without `onSale` the button says availability is on Eventbook instead of promising tickets.
- `onSale` and `priceLei` also drive the next-concert card on the home page (`NextConcert.tsx`) and the concert page header. Only 23 December 2026 was on sale on Eventbook on 22 December; set both fields when the January concerts appear there.

## Reusable parts

- `src/components/useNow.ts` and `IfPast.tsx`: the browser clock moves a concert from "next" to "past" two hours after it starts, without a rebuild. Checked with a faked clock at 7 January 2027 (next is 13 January) and 10 February 2027 (says nothing further is announced and links to the official programme). Checked again after the second design pass, in both languages, also at 24 December 2026.
- `src/components/Programme.tsx` (month groups, filters), `MonthGrid.tsx` (calendar that links days to concerts), `NextConcert.tsx` (next concert and the calendar of its month).
- `src/components/Photo.tsx` with `content/images.json`: widths, alt text in both languages and source page for every photo.
- `.prices` in `globals.css`: a price table that becomes stacked rows under 700 px. The explicit `role` attributes in `Tickets.tsx` keep it a table for screen readers after `display: grid`.
- `public/brand/friza.svg`: repeating frieze drawn for this site, after the peacock vaults of the Palace of Culture; used once, as the upper edge of the footer.

## Menu

The original has nine top-level items; here there are seven, in the same order, plus the logo (Home) and one button (Bilete / Jegyek). The Hungarian menu uses the original's Hungarian labels. All of it is in `src/site/menu.ts`; the header, the phone list and the footer read the same data. An arrow marks links to the official site.

| Original item | Here |
| --- | --- |
| Home | the logo |
| **Filarmonica**: Prezentare, Cartea de aur | `/filarmonica`, `/filarmonica#cartea-de-aur` |
| Orchestra, Cor, Cvartetul, Dirijori | their pages under `/filarmonica/` |
| Galerie foto cvartet (third level) | link on the quartet page to the official gallery |
| Personalul de conducere, tehnic și administrativ | `/contact#conducere`, with a link to the full official list |
| Prețuri bilete concert | `/bilete#preturi` |
| Raport de activitate, Consultări cu copiii | official pages 20 and 70 |
| Anunțuri | `/noutati` ("Noutăți și anunțuri"), which links to the official announcements |
| **Concerte** | `/concerte` |
| **Festivaluri** (page and three children) | "Toate festivalurile" and one section per festival. The three official child pages are empty, ours are not. Festivalul Muzicii de Divertisment and Săptămâna Tiberius were added: the original describes them only in the page text |
| **Concerte educative** | `/concerte-educative` |
| **Galerie**: Foto, Video, Audio | `/galerie`, `#video`, `#audio` |
| **Informații de interes public** | group "Informații publice" (Hungarian "Közérdekű adatok"), first entry `/informatii-publice` |
| Legislație, Structura, Regulamente, Carieră, Rapoarte Legea 544, Buletin, Declarații de avere | official pages 37, 16, 18, 17, 68, 69, 11 |
| Asigurarea accesului, Buget, Achiziții publice, Protecția datelor, each with third-level children | one section each on `/informatii-publice`, where every child is a link to its official page |
| **Contact**: Coordonate, Relații cu presa, Petiții | `/contact`, `/contact#presa`, official page 46 |
| Program de funcționare, Program de audiențe | merged into `/contact#program`: both official pages are under construction |
| **Integritate instituțională** and its seven children | headed group in "Informații publice", linking to official pages 41 and 47 to 53 |

Dropped: the second "Buget" (same label and address as its parent), the empty parent page 39 of data protection (its three children are linked), the English link (under construction), the search box (no server), the top bar duplicate of Contact. The social links are in the footer.

- `SiteMenu.tsx` differs from the shared component in one point: when a page appears in several groups (tickets under Filarmonica, contact under both), only one group is marked current, and a direct link wins over a link to a section.
- Between 1024 and 1279 px the bar shows only the other language, not both; Hungarian labels need this to fit at 1024 px.
- The footer groups fold on phones (`FooterGroup.tsx`); open they would add about 1600 px to every page.

## Style

- One photograph on the first screen (`concert-februarie`, now also 2400 px wide), chosen because the dark front of the stage gives the title a quiet background. Title contrast was measured on the brightest pixels behind it: about 5:1 or better at 375, 1024, 1440 and 1920 px (Romanian title).
- One card (`Card.tsx`) for concerts, festivals, news, ensembles, contact desks and document groups. One text-and-photo layout (`Duo` in `Parts.tsx`) for page heads, the Palace, access and conductors. One label-and-text list (`.facts`) for history, visitor rules, performers and discography. One section spacing (`--space`).
- Burgundy with a light tint; gold only in the footer frieze and focus rings on dark areas. The colour per kind of concert is gone: the kind is written on the card.
- Piazzolla for headings, Alegreya Sans for everything else.
- Removed: arch crops, header frieze, green bands, overlapping box on the Palace photo, giant dates, coloured concert headers, pill buttons, two-column section headings, the sub-navigation strip on the ensemble pages (the dropdown replaces it).

## Reading the official site

- The programme is one month per page: `/main/getConcerts/1/<unix timestamp>`. Follow the previous and next links instead of building timestamps.
- Hungarian is switched by `/main/hu`, which sets a cookie; fetch it with a cookie jar, then fetch the same pages again. The English link has no content.
- A concert row can carry a class (`<li class="open">`). Splitting on a plain `<li>` merged the 22 December concert into the previous one and marked the wrong concert as cancelled. Count the rows against the page after parsing.
- The price decision (Mureș County Council no. 94, 30 July 2026) is a scanned PDF with no text layer; the table was read by eye.
- The printed programme (PDF) is often fuller than the web page. The 23 December works come from it.
- Pages 1, 4, 6, 7, 15 and 28 under `/main/getPage/` hold conductors, choir, orchestra, quartet, the building and the photo gallery.

Spelling corrected from the source, for the owner to confirm: Moses Hogan; "Sus la 'naltul cerului"; "vechi ardelenești"; "A-dúr"; the swapped Romanian and Hungarian titles of "Muntele / A hegy"; the festival year on 27 October (2025 to 2026); "Târgu Mureș" for "Tîrgu Mureș". Some Hungarian instrument names, and Hungarian text for prices, visiting rules and public information, are translations made for this proposal and need a native check.

## Images

- Every photo is from the official site; its source page is the `source` field in `content/images.json`. Posters in `public/images/afise/` are from the monthly programme pages. The logo in `public/brand/sigla.png` is the mark in the official page header, only 28 x 81 px.
- Left out: gallery sets whose metadata names a photographer or studio (Vienna 2024, 26 September 2022), the Germany tour (credit unclear), school concert photos (children), and the 11 December 2026 poster (a child figure).
- Check the metadata before using a gallery photo: `magick identify -format '%[EXIF:Artist] | %[EXIF:Copyright]\n' <file>`.

## Traps

- Full-page screenshots show empty boxes for `loading="lazy"` photos. Before the shot, set `loading = 'eager'` on all images and await `decode()`. The site itself is fine.
- A plain `a { color }` in the site's CSS beats the menu component, whose link colours are set with `:where()`. Use `:where(a:not(.sm a))`.
- `::first-letter` works only on block boxes: a capitalised date inside `<strong>` needs `display: block`.
- Long Hungarian compounds break in the middle in large headings; put a soft hyphen (`\u00ad`) at the word joint, as in `src/views/Others.tsx`.
- Hungarian dates put the year first ("2026. december"). Use `monthYear` and `dayMonth` in `src/site/concerts.ts`, never "month + year" by hand.
- The first publish of a new name waits for a certificate (the command says so); let it finish, it ends by printing the address.

## What the brief should have said

- `AGENTS.md` describes the block and CMS template. State that a site may replace it entirely, and which files must stay (`scripts/`, `package.json`, `.env`, a static export with `out/index.html` and `out/404.html`).
- For a concert hall, ask for the date the programme was read to be printed on the page.

## Checks done

After the design pass: menu test on `/` and `/hu` at 1440, 1024 and 375 px by mouse, touch and keyboard; 94 pages crawled without broken links, sections or images; no sideways scroll on 19 page types at 320, 375, 768, 1024, 1100, 1280 and 1440 px. External links were not requested again.

First pass, all 94 pages: no broken internal links or anchors, one `h1`, title, description and correct `lang`. No sideways scroll at 375, 768, 1024 and 1440 px. Keyboard focus visible, mobile menu closes with Escape. Outgoing links all answered on 22 December 2026.

## Second pass (check agent, 22 December 2026)

Compared with the source: all 33 concerts (October to January), the price table, the audience rules, contacts, rosters, history and the Hungarian programme for December and January. Fixed:

- The next concert on the home page always said "Bilete pe Eventbook", so from 24 December it would have promised tickets that were not on sale.
- "94 de concerte" in 2025 is "94 de evenimente artistice" in the activity report (page 39 and the conclusions).
- The 5 October concert continued in the Great Hall. Only the poster says so: read the poster strip too, not just the programme page.
- Refunds for card and online payments follow the ticket operator's rules (art. 2, par. 4b); the page only covered cash.
- Hungarian possessives ("híres keringői, polkái és indulói"), the 2024 and 2026 history entries missing in Hungarian, one-name "soliști" in the discography, crowded price headers at 375 px.

How to check faster:

- `preview_evaluate` stops after 15 s. For an audit of all pages start an async function that writes to `window.__R`, return at once, and poll it. One same-origin iframe, set to 375 and then 1440 px wide, covers all 94 pages and the 404 without reloading the tab. Include 320 px: long Hungarian words in headings and the date lists widened some pages there while 375 px was clean. Wait about 350 ms after changing the iframe width, otherwise 1440 px reports a false 5 px overflow.
- To look at several pages in one screenshot, replace the body with same-origin iframes side by side (five at 375 px, or two at 1440 px scaled to 0.66) in a 1920 x 3600 viewport, and set lazy images to eager inside each.
- `.prices .num` sets `nowrap` and outranks `.prices thead th`, so header wrapping on phones needs `.prices thead th.num`.
- Right after a publish one edge copy of a page can still be the old one and point at chunks that are gone. Fetch the page again before calling it broken.
- If `cf auth whoami` says "Not logged in", `ship` still commits and pushes; send the pushed commit id to the publisher on the other account and watch `/webdev-build.txt` for it.
- Several agents share the preview browser and the scratchpad: open a tab with `reuseExistingTab: false`, pass its `tabId` on every call, and keep files in a folder named after the site.

## Open placeholders

- Works of the 11 December educational concerts and of the cancelled 22 December concert.
- Parking and public transport; how a school class books.
- Secretariat hours and audience hours (the official pages are under construction).
- Dates and programme of the next "Tiberius" chamber music festival.
- Full Hungarian "about" text (under development on the official site).
- February 2027 programme; posters for 13 to 29 January 2027.
- Larger or vector logo; confirmation of photo rights.
