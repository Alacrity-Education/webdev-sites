# Findings: kogayon

Asociația Kogayon, `site/kogayon`, https://kogayon.webdev.alacrity.ro. 13 Romanian pages (one per file in
`content/pages/`, minus `en`), 19 trail pages, 14 news and event pages, one English summary page (`/en`). The second pass
(menu and simpler style) is described first; the sections after it are from the first version, corrected where they changed.

## Second pass: menu

The original has one flat list of 11 links, with no groups. **The groups are ours: this is a regrouping, not a copy.**
The labels and their relative order are kept inside and between groups as far as grouping allows. The park and its trails
were never in that menu (only in an image box at the foot of each page), so their group follows the park's own page tree.

New tree (same in English, where links to Romanian pages carry an `RO` mark):

- Asociația: Cine suntem, Echipa, Galerie Kogayon, Documente, Parteneri
- Parcul: Parcul Național Buila-Vânturarița, Natura parcului, Comunități, Trasee turistice, Puncte de intrare și acces, Hărți,
  Reguli de vizitare, Cazare/refugii/campare, Obiective turistice
- Ce facem: Management arii naturale protejate, Conservarea geodiversității și biodiversității, Educație ecologică – Ranger
  Junior, Ecoturism – Oltenia de sub Munte, Proiecte încheiate
- Noutăți
- Implică-te: Fii voluntar, Informează-ne, Sprijină financiar, Donează 3,5% (official page)
- Contact

| Original menu item | Now |
| --- | --- |
| 1 Echipa | `/asociatia#echipa`; member pages are not copied (private people), one link to the official page |
| 2 Management arii naturale protejate | `/arii-protejate` |
| 3 Conservarea geodiversității și biodiversității | `/arii-protejate#conservare` |
| 4 Educație ecologică - Ranger Junior | `/ranger-junior` |
| 5 Ecoturism - Oltenia de sub Munte | `/proiecte` |
| 6 Galerie Kogayon | `/galerie`, with links to the 7 official albums |
| 7 Documente | `/rapoarte`; press reviews and old brochures by link to the official page |
| 8 Implică-te | `/voluntariat` (`#informeaza-ne`, `#sprijin`); donation only on the official page |
| 9 Forum | **dropped**: forum.kogayon.ro does not resolve |
| 10 Parteneri | `/asociatia#parteneri`, with a link to the official page |
| 11 Contact | `/contact` |

| Original park tree, image boxes and sidebar | Now |
| --- | --- |
| Park intro | `/parcul` |
| Localizare, Geologie, Geomorfologie, Hidrologie, Pedologie, Speologie, Clima, Habitate, Floră, Faună | summary in `/parcul#natura`, official pages listed below it (external) |
| Puncte de intrare/Acces | `/vizitare#acces` |
| Harta parcului, Harta turistică, tur virtual | `/vizitare#harti` (external files) |
| Comunități and its 4 pages | `/parcul#comunitati`, official pages listed below it (external) |
| Turism: reguli, cazare, obiective naturale and antropice, cățărare | `/vizitare#reguli`, `#cazare`, `#obiective`, with the official pages linked |
| Descriere trasee (19) | `/trasee`, one menu link; each trail has its page |
| Rezervația Muzeul Trovanților (trovanti.ro) | `/arii-protejate#trovanti`; **trovanti.ro is not linked**, it does not resolve |
| Doneaza 3,5% | official page, external |
| Noutăți, newsletter, sondaj 2024 | `/noutati` with a link to the old news, footer, `/rapoarte` |

carpates.org and coalitiapentrumediu.ro no longer show the organisations they belonged to. No page here links to them, to
trovanti.ro or to the forum (`grep -rE 'carpates|coalitia|trovanti\.ro|forum\.kogayon' content src`).

New pages: `/vizitare` (access, rules, lodging moved out of `/parcul`), `/arii-protejate` (the Trovanți section moved out of
`/proiecte`), `/galerie` (the photo set moved out of `/parcul`). No page was removed.

What worked:

- One tree in `header.json` read by `src/Header/tree.ts`; header, phone panel and footer cannot drift apart.
- A group opened by pointing closes when the mouse leaves; one opened by click stays. Without that difference, a mouse click
  right after hovering closes the menu. Hover is ignored for touch and in the phone panel.
- `hidden` on the closed list keeps its links out of the Tab order; do not give `.drop` a `display` value, it would cancel it.
- The last groups open to the left (`.group:nth-child(n + 4) .drop`), so they fit at 1024 px.
- `/en` is another root layout: links from it to Romanian pages are plain `<a>` with `hrefLang`.

## Second pass: style

- One family (Sofia Sans), white and one pale green, deep green for headings, buttons, bands and footer, orange for one button
  on the home page and the current-section line. One radius (`--radius`), one card, one button shape, one section frame.
- First screen: photo 1 full width, title, one button. The introduction moved to the first section below.
- The only motif left is the trail paint mark (`Waymark`), beside trail names. Removed: ridge drawings, arrow-shaped buttons,
  signpost, cream plates, condensed second font. The ridge's ten summit heights are now a row of facts on `/parcul`.
- Trail maps stay: they are content.
- Hero types (`hero.image` or not): photo with the title on it and the lead below, or a flat green band. The home photo ends
  in dark fog, so it needs a lighter gradient than the others.

## Where time went, and the fix

- **The template was replaced, not edited.** Its blocks, Payload types, daisyUI theme and content are tied to Alacrity.
  Deleting `content/`, `public/`, `docs/`, `README.md` and most of `src/`, then writing small typed blocks with one CSS
  file, was simpler than restyling. Kept from the template: `src/data/index.ts` (reads JSON, resolves `$ref`),
  `next.config.js`, `package.json`, `scripts/`, `.github/`. With this, `npx tsc --noEmit` reports 0 errors, not 16.
- **Two languages need two root layouts, and then the 404 page breaks.** With `src/app/(frontend)/layout.tsx` and
  `src/app/(en)/en/layout.tsx` as the only root layouts, `out/404.html` is Next's built-in English page. Fix: a
  pass-through `src/app/layout.tsx` that returns `children`, and `src/app/not-found.tsx` that renders its own
  `<Shell lang="ro">`. Check with `grep -o '<html[^>]*>' out/404.html`.
- **`public/_redirects` from the template sends `/en` to `/`.** Delete or rewrite it before adding an `/en` page.
- **SVG map labels at 375 px.** SVG text shrinks with the drawing. Under 40rem the map text is larger, minor places are
  hidden, and each place has a `side` (start, end, above, below) in `content/globals/trail-map.json`.
- **zsh stops on a glob that matches nothing** (`rm -f t-*`, `--include=*.html`), and the rest of the line does not run.
  Quote patterns or run the line in `bash -c`.

## What to change for what

| To change | Edit |
| --- | --- |
| Menu and footer columns, both languages | `content/globals/header.json` (`nav[]`: `label`, `en`, then `href` or `links[]`; `enHref` when `/en` has its own section) |
| Address, other sites, redesign line in both languages | `content/globals/footer.json` |
| A page | `content/pages/<slug>.json`; a new slug is routed by `src/app/(frontend)/[slug]/page.tsx` |
| A news item or event | `content/posts/<slug>.json`; `kind` is `noutate` or `eveniment`, `date` sorts, `dateLabel` is shown |
| A mountain trail | `content/trails/<nn>.json` (facts, waymark, winter rule, SVG `path`, map label position) |
| Map places, village loops | `content/globals/trail-map.json` |
| Colours, type, all layout | `src/app/(frontend)/globals.css`, tokens in `:root` |
| Fonts, `<html lang>`, skip link | `src/app/shell.tsx` |
| Site name, titles, noindex | `src/utilities/siteMetadata.ts` |

Every content shape is typed in `src/types.ts`. Block props are typed in `src/blocks/<Name>/Component.tsx`, and
`src/blocks/RenderBlocks.tsx` maps `blockType` to them.

## Content shapes that worked

Plain strings with two inline marks (`**bold**`, `[label](/path)`) instead of Lexical JSON; `src/components/Md.tsx`
renders them.

    {"blockType": "list", "title": "...", "intro": ["..."], "tone": "mint",
     "items": [{"title": "...", "meta": "...", "text": "...", "href": "/...", "image": {"$ref": "media/5"}}], "actions": [...]}
    {"blockType": "facts", "title": "...", "items": [{"label": "...", "value": "..."}]}
    {"blockType": "posts", "title": "...", "kind": "noutate", "limit": 3, "actions": [{"label": "...", "href": "/noutati"}]}
    {"blockType": "trailPicks", "title": "...", "trails": [1, 5, 7], "actions": [...]}
    {"blockType": "documents", "title": "...", "items": [{"label": "...", "href": "https://...", "note": "PDF"}]}
    {"blockType": "gallery", "title": "...", "images": [{"media": {"$ref": "media/5"}, "caption": "..."}]}
    {"blockType": "placeholder", "title": "De completat: ...", "text": "..."}

`content/media/<id>-<name>.json` has two extra fields: `source` (page the image came from) and `credit` (shown on the
photo).

## Reusable parts

- `src/components/Waymark.tsx`: Romanian trail signs (triangle, cross, dot, stripe; red, blue, yellow) as SVG with a text name.
- `src/components/TrailMap.tsx`, `TrailExplorer.client.tsx`: schematic map from GPX tracks, with a filtered list linked to it.
  The tracks were simplified with Douglas-Peucker and projected to one SVG viewBox; the result is only the `path` strings.
- `src/components/Card.tsx`: the one card (image, date, title, text), used for lists, news and trails.
- `src/components/External.tsx`: the arrow and hidden text on every link that leaves the site; `Md.tsx` adds it by itself.
- `src/blocks/Placeholder`: dashed box for a missing fact, easy to find later with `grep -rl '"placeholder"' content/pages`.
- `src/Header/Nav.client.tsx` and `tree.ts`: dropdown bar and phone panel from one list, no library.

## Build, publish and image traps

- `scripts/webdev build` can pass with type errors; run `npx tsc --noEmit` too.
- Full-page screenshots at 1440 px showed blank thumbnails on `/noutati`. The images were fine: the capture ran before
  they were painted. Before treating a blank image as broken, scroll to it, wait 1 to 2 seconds and capture only the viewport.
- To test the filters on `/trasee` in a browser script, click the `label` with `.chip`; the inputs are transparent.
- `out/` is rebuilt from nothing. Screenshot tools must serve `out/<page>.html` for `/<page>`.
- Screenshots of one element miss lazy images further down. Scroll the page first.
- The official gallery images are at most 800 px wide. Use them in columns, not full width. The large photos come from
  the association's second site, discover-oltenia.ro.
- The official logo exists only as a 203 x 142 px PNG on a cream ground, so it shows as a small cream tile in the white bar.

## Found by the check of the published site

- **Dashed SVG lines closed up.** With `stroke-linecap: round`, each dash grows by the stroke width, so `14 6` at width 7
  is a solid line and the map key was wrong. The gap must be at least twice the stroke width (`TrailMap.tsx`, `VillageMap`).
- **Safety facts on long source pages are easy to lose.** The page of trail 11 says, near its end, that the ridge beyond
  Vânturarița Mare is closed. Read each `traseul-<n>` page to the last paragraph. All lengths, altitudes, times and winter
  rules in `content/trails/` were compared with those pages by script, with no differences.
- **English pages need English image text.** `altEn` in `content/media/*.json` and `lang` on `Hero` cover alt and credit.
- News and programme text on discover-oltenia.ro can differ for one event (four dates announced, three days reported).
  Use the report for what happened and the programme for place and hour.
- Poveștile Pădurii: kogayon.ro gives 2 to 4 hours, discover-oltenia.ro 3 to 5. The site shows 2 to 4.
- `Toamna cu gust` (24 October 2026) was left out: a guesthouse held it, and the association only recommended it.

## What the brief or AGENTS.md should have said

- The association runs two public sites. kogayon.ro has the trails, park rules, older reports and gallery;
  discover-oltenia.ro has the current news, events, projects, team and recent reports. Read both from the start.
- AGENTS.md describes only the template's blocks. It should say that replacing them is allowed, and which files to keep.
- AGENTS.md should mention `public/_redirects` and the root layout rule for sites in two languages.

## Facts where the sources disagree

- Founding year: the 2025 report says active since 2003, the 2024 report says 2004. The site uses 2003.
- Difficulty of trails 2, 10, 11, 12 and 17 differs between pages. The stricter rating is used, and `/trasee` says so.
- Buila Trail Race: sources differ on date and edition.
- The UNESCO geopark candidacy was withdrawn in July 2024, and co-administration of the park ended in 2016. Older pages
  still describe both as current.
- Ranger Junior participants: discover-oltenia.ro/proiecte/ shows "7000+" in its figures and "peste 5000" in an older text on the same
  page; kogayon.ro also says 5000. The site uses 7000 and names the page and the month it was read.
- Vârful Stogu is published as 981 m, which looks low for the ridge. Shown as published.

## Image sources

From discover-oltenia.ro (ids in `content/media/`):

| Id | Source page |
| --- | --- |
| 1, 4 | https://discover-oltenia.ro/evenimente/ (photo: Daniel Mîrlea, from the file's own credit) |
| 2 | https://discover-oltenia.ro/ (photo: Daniel Mîrlea, from the file's own credit) |
| 3 | https://discover-oltenia.ro/ |
| 5 | https://discover-oltenia.ro/evenimente/pe-potecile-caprelor-negre/ |
| 6 | https://discover-oltenia.ro/evenimente/tura-cu-povesti-oltenesti-in-culori-de-toamna/ |
| 7, 8, 10 | https://discover-oltenia.ro/noutati/ |
| 9 | https://discover-oltenia.ro/evenimente/ |
| 11 | https://discover-oltenia.ro/muzeul-trovantilor/ |
| 12 to 23, 25, 26 | https://kogayon.ro/ro/galerie-kogayon/ |

Logo: https://kogayon.ro/files/7013/7693/3919/logo.png. The maps, waymarks and favicon were drawn for this site.

## Open placeholders

- Office opening hours; park ticket price; date of the next guided hike; Ranger Junior 2027 camp dates.
- Activity reports for 2015 to 2018 and 2020 to 2022: not found on either site.
- Vector or larger logo.
- Permission and photographer names for the photos; only three files carry a credit.
- Confirmation of the points under "Facts where the sources disagree", and of the current state of the waymarks.
