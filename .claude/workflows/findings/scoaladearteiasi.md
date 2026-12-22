# scoaladearteiasi: findings

Verified on 22 December 2026 while building https://scoaladearteiasi.webdev.alacrity.ro. Paths are relative to the site's folder.

## How this site is put together

- Pages are `content/pages/<slug>.json` with `layout: [{ "blockType": "...", ...props }]`. The `hero` field is gone; a page starts with a `hero` (home) or `pageHead` block. `src/blocks/RenderBlocks.tsx` maps the 19 block names to components in `src/blocks/School/`; the JSON fields are the component's props, as plain strings and arrays, not Lexical. An unknown `blockType` fails the build.
- `content/classes/*.json` (14 classes) feeds the menu, the footer, the home page cards, `/clase`, each `/clase/<slug>`, the test list on `/inscriere` and the list on `/profesori`. Edit a class once, there.
- `content/news/*.json` feeds `/noutati` and the three posters on the home page. `date` only sorts; `when` is what people read.
- `src/data/school.ts` has the types and `getClasses` / `getNews`. The generic loader (`data.find`) reads any new `content/<name>/` folder without changes, including `{"$ref": "media/3"}`; only its TypeScript type needs a cast.
- Links in this site's JSON are plain `href` strings, so the build does not catch broken ones. Crawl the built site after renaming a page.
- Theme: all of it is in `src/app/(frontend)/globals.css` (plain CSS classes, Tailwind only for the reset). daisyUI and `.prose-alacrity` were removed, so the original blocks still in `src/blocks/` would render unstyled.

Shapes that worked:

```json
{"blockType":"pageHead","title":"…","lead":"…","image":{"$ref":"media/10"},"links":[{"label":"…","href":"/contact"}]}
{"blockType":"prose","title":"…","tone":"mist","paragraphs":["…"],"image":{"$ref":"media/25"},"todo":"…","links":[]}
{"blockType":"calendar","title":"…","status":"…","rows":[{"what":"…","when":"…","note":"…"}],"todo":"…"}
{"blockType":"closing","title":"…","text":"…","links":[{"label":"…","href":"/clase"}]}
```

## Reusable pieces

- `tools/add-photos.mjs <manifest.json>`: adds many pictures at once in 480, 960 and 1800 px, with alt text, focal point and source page in the media JSON. `src/components/Photo` turns that into `srcset`. `scripts/add-image.mjs` makes a single 1920 px file, too heavy for a page with 14 pictures.
- `src/Header/Menu.tsx` with `src/Header/menu.css`: the dropdown menu, see "Second pass".
- `src/blocks/School/Card.tsx`: the one card (picture, title, text). `src/blocks/School/shared.tsx`: `Section`, `Rows`, `Actions`, `SmartLink` (marks external links), `Todo` (visible placeholder).
- The picture-fold opening of the first version (`Bellows.tsx`) was removed; it is in commit 61eede4.
- `src/components/Mark`: a one-colour logo from a small JPEG: enlarge and threshold with ImageMagick, then `potrace -s --flat`.

## Where time was lost, and the fix

- **404 page.** With `layout.tsx` and `not-found.tsx` inside `src/app/(frontend)/`, `out/404.html` was Next's own English page here. Moving both to `src/app/` fixed it. `scripts/build.sh` only checks that the file exists, so check its title: `grep -o '<title>[^<]*' out/404.html`.
- **Empty pictures in screenshots.** Pictures with `decoding="async"` were sometimes blank in full-page screenshots although the report said none were broken. They showed up after that attribute was removed.
- **First screen.** Full-page screenshots hide what falls below the first screen. Take one viewport-size screenshot of the home page too.
- **Shell.** The shell is zsh: an unquoted `--include=*.ts` stops the whole command with "no matches found". Quote globs.
- **Deleting copied content.** Use `git rm -r` on the site branch. Deleting `src/Header/config.ts`, `src/Footer/config.ts` or `src/heros/config.ts` adds type errors, because `src/payload.config.ts` and `src/collections/Pages` import them; the components beside them can go.
- **Type check.** After moving a layout, `npx tsc --noEmit` reports one stale error from `.next/types` until the next build.

## Added by the check

- **Names inside posters.** The exhibition poster (media 33) printed a student's full name in large type although the text beside it left it out. Look at each poster at full size, not at the thumbnail. The first crop still left a first name, because the exhibition's title contains it: check titles, alt text and signatures too. The picture now shows only the drawings and the card has a generic title.
- **Cropped posters.** `object-fit: cover` in a fixed frame cut the last lines of posters on the home page. `.card-image.is-poster` shows them whole (`contain`, on a pale mat).
- **Contrast over photographs.** axe-core (in the repository's `node_modules`) passes every page here but does not measure text over pictures. Hide the text, screenshot its box and compare the pixels with the text colour. Three class names in the first version were at 3.4 to 4.1:1.
- **Open menu at 375 px.** When a wrapping flex header has only a `min-height` on the container, its first row shrinks as the menu opens and the logo touches the top edge. The `min-height` belongs on the row's own items (`.brand`).
- **Hyphens.** Browsers break "site-ul", "foto-video" and "2026–2027" after the dash. `src/utilities/noBreak.ts` adds a word joiner; `RenderBlocks` runs every block's text through it. Text written in a component, or read there from `content/classes` or `content/news`, needs its own `noBreak()` call.
- **People lists.** Compare each name with the sentence it comes from: Traian Mocanu stood under "Au predat aici", but the school's history names him only as a director.
- Test hours, criteria, fees, dates and names were compared again with the saved official pages and scans. The four official forms and the outside links in the footer answered 200.

## Second pass: menu and simple style

### The menu component

- `Menu.tsx` (client, self-contained) takes `items: { label, href, overview?, columns?: { title?, links }[] }[]`. An item without `columns` is a plain link. Copy it with `menu.css`; the CSS needs `--navy --red --muted --rule --radius --gutter --header`, `.sr-only`, and a header whose `.wrap` row is `position: relative`.
- The tree is in `content/globals/header.json`. `src/Header/getMenu.ts` reads it for the header and the footer, so the two cannot differ. `"from": "classes"` fills a group with one column per discipline from `content/classes/`.
- A group's button only opens and closes; the group's own page is the first link in the panel (`overview`).
- Mouse: hovering opens, leaving closes, a click keeps it open. A click right after hovering must not close the panel, hence `group.hover`. Touch and keyboard use the click only.
- Panels touch the bar, without a gap: with one, the mouse leaves the item on the way down and the panel closes. A panel with several columns is placed against the `.wrap` row (`li.is-wide { position: static }`), so it can never leave the screen.
- Links to a section (`/inscriere#taxe`) need an `id` in the block's JSON and `scroll-padding-top` equal to the sticky header's height.
- At 320 px the menu button wrapped below the logo; check that width as well.

### Original menu and where each item went

Read on 22 December 2026. One level, eight items; the bar shows a "three dots" button that holds the items that do not fit (Transparență, Contact, sometimes Noutăți).

| Original item | Here |
| --- | --- |
| Acasă `/` | the logo, `/` |
| Prezentare `/prezentare/` | group "Prezentare": `/despre` and its sections Istoric, Titel Popovici, Au predat aici, Directorii școlii |
| Prezentare, "Galerie Foto" section | "Galerie foto", link to the official page (the photos show people) |
| Profesori `/profesori/` | `/profesori` |
| Specializări `/programs/` and its class pages | group "Specializări": `/clase` and the 14 `/clase/<slug>` pages, by discipline |
| Înscriere `/inscriere/` | group "Înscriere": `/inscriere` and its sections Taxe, Acte și formulare, Proba de aptitudini, Calendar |
| Noutăți `/chess-4/` | `/noutati`; its closing band links the official archive |
| three dots | dropped; its items are in the bar |
| Transparență `/classic-3/` | link to the official archive, marked as external |
| Contact `/contact/` | `/contact` |
| Footer: Ministerul Culturii, Ministerul Educației și Cercetării, Consiliul Județean Iași | footer, "Instituții" |
| Footer: Home, Specializări, Profesori, Înscriere, Transparență, Contact | the same addresses as above |
| Footer: Articole | dropped: same address as Transparență |

Teachers' phone numbers are on the official class pages, not on the official teachers page; the links on `/profesori` and `/inscriere` pointed to the wrong one and were corrected.

### Style

- One family (Sofia Sans; the extra condensed cut is gone), navy headings and footer, red only for buttons and active links, white and one pale tint for the bands.
- The home page opens with one photograph, a title and one button; the 14 classes follow as cards. Every inner page, classes included, opens with the same `PageHead`.
- The motif is the monogram, large and pale, once per page in the closing band. The pleats over photographs, the brass accent, the red and navy bands and the numbered rules are gone.

## What the brief or AGENTS.md should say

- `public/_redirects` sends `/ro/*` and `/en/*` to the home page. Every new site should delete it.
- Check who and what is in the source's documents as well as its photos: posters and result lists carry students' names.
- Say whether teachers' published mobile numbers count as personal data. Here they were left out and the official page is linked.

## Source notes

- The official site answered ordinary slow requests; nothing was refused. Test schedules, criteria and contest results exist there only as scanned images, so they were read by eye.
- Images are full resolution: remove the `-300x200` suffix from a thumbnail's address.
- Page addresses there do not match their topics: `/services/coregrafie/` is folk singing, `/services/sculptura/` is choreography, `/services/percutie/` is mass-media, `/services/canoto/` is pop singing. Each class file has the right one in `source`.
- Contradictions in the source: founded 1954 (history) or 1956 (presentation); first-year enrolment ran from 31 August to 11 September 2026, while files and the fee were taken from 1 to 12 September (both are shown); the 2026 test schedule prints the year 2025 beside each time, although it was issued on 7 September 2026 for 2026-2027 (explained on `/inscriere`); street written "Sturza" on the contact page and "Sturdza" on the letterhead (letterhead used); the piano teacher has two surnames, "Oana Popa" on the teachers page and the 2026 poster (used) and another on the class page.
- Spelling normalised from the history text: Nelly Miricioiu, Corina Chiriacescu-Gavriș.
- Left out on purpose: candidates' and prize-winners' names, teachers' mobile numbers and portraits, the bank account, the 2021 contract template.

## Image sources

Every file in `content/media/` has a `source` field with the page it came from, all on scoaladearteiasi.ro.

- 1-24: the class pages under `/services/`. Number 12 (stage backdrop) and 13 (gala stage) are cropped so that no person is visible; 19 is cropped to remove a person at the edge.
- 25: the entrance, from the home page. It exists only at 269x279 px, so it is shown at that size.
- 30-35: event posters, from the news posts. Number 31 is cropped to remove the participants' names, 33 to the drawings alone, without title, name or signature.
- Logo: traced from `SIGLA.jpeg` on `/inscriere/`.
- Not used: stock pictures (home page slider, `1-jazz.jpg`, `1-arta-decorativa.jpg`, `scoala-de-arte-3.jpg`, trumpet and saxophone thumbnails) and every photo with recognisable students.

## Open placeholders

- Enrolment calendar for 2027-2028.
- Upcoming events: the newest post on the official site was from 21 September 2026.
- Founding year, 1954 or 1956.
- Biography of Titel Popovici and the year the school took his name.
- Teachers for choreography and for painting, graphics and iconography; whether these two and mass-media take new students (none is in the 2026 test schedule).
- Mass-media course content.
- Secretariat hours and access information (transport, parking, step-free access).
- A larger photograph of the building.
