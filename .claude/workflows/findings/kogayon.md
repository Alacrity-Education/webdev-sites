# Findings: kogayon

Asociația Kogayon, `site/kogayon`, https://kogayon.webdev.alacrity.ro. 11 Romanian pages (one per file in
`content/pages/`, minus `en`), 19 trail pages, 14 news and event pages, one English summary page (`/en`).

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
- **The hero photo.** Text over the middle of a landscape hides the subject. What worked: a photo box with a fixed
  height, a gradient from its foot into the page colour, and the text below it (`.hero-home` in `globals.css`).
- **SVG map labels at 375 px.** SVG text shrinks with the drawing. Under 40rem the map text is larger, minor places are
  hidden, and each place has a `side` (start, end, above, below) in `content/globals/trail-map.json`.
- **zsh stops on a glob that matches nothing** (`rm -f t-*`, `--include=*.html`), and the rest of the line does not run.
  Quote patterns or run the line in `bash -c`.

## What to change for what

| To change | Edit |
| --- | --- |
| Menu, language link | `content/globals/header.json` (`nav`, `action`, `language`) |
| Footer columns, address, redesign line in both languages | `content/globals/footer.json` |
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

    {"blockType": "list", "title": "...", "intro": ["..."], "tone": "mint", "columns": 2,
     "items": [{"title": "...", "meta": "...", "text": "...", "href": "/..."}]}
    {"blockType": "facts", "title": "...", "items": [{"label": "...", "value": "..."}]}
    {"blockType": "posts", "title": "...", "kind": "noutate", "limit": 3, "layout": "cards", "action": {"label": "...", "href": "/noutati"}}
    {"blockType": "gallery", "title": "...", "images": [{"media": {"$ref": "media/5"}, "caption": "..."}]}
    {"blockType": "placeholder", "title": "De completat: ...", "text": "..."}

`content/media/<id>-<name>.json` has two extra fields: `source` (page the image came from) and `credit` (shown on the
photo).

## Reusable parts

- `src/components/Waymark.tsx`: Romanian trail signs (triangle, cross, dot, stripe; red, blue, yellow) as SVG with a text name.
- `src/components/TrailMap.tsx`, `TrailExplorer.client.tsx`: schematic map from GPX tracks, with a filtered list linked to it.
  The tracks were simplified with Douglas-Peucker and projected to one SVG viewBox; the result is only the `path` strings.
- `src/components/Ridge.tsx`: a mountain profile from a list of `{name, alt}`, with separate wide and narrow drawings.
- `src/blocks/Placeholder`: dashed box for a missing fact, easy to find later with `grep -rl '"placeholder"' content/pages`.
- `src/Header/Nav.client.tsx`: mobile menu with Escape, focus return and `aria-current`.

## Build, publish and image traps

- `scripts/webdev build` can pass with type errors; run `npx tsc --noEmit` too.
- Full-page screenshots at 1440 px showed blank thumbnails on `/noutati`. The images were fine: the capture ran before
  they were painted. Before treating a blank image as broken, scroll to it, wait 1 to 2 seconds and capture only the viewport.
- To test the filters on `/trasee` in a browser script, click the `label` with `.chip`; the inputs are transparent.
- `out/` is rebuilt from nothing. Screenshot tools must serve `out/<page>.html` for `/<page>`.
- Screenshots of one element miss lazy images further down. Scroll the page first.
- Automatic contrast checks give false alarms for `.arrow` and `.plate`: their colour is drawn by `::before`.
  Those pairs were chosen by hand (dark text on orange and cream, white on deep green).
- The official gallery images are at most 800 px wide. Use them in columns, not full width. The large photos come from
  the association's second site, discover-oltenia.ro.
- The official logo exists only as a 203 x 142 px PNG on a cream ground, so the header shows it on a cream plate.

## Found by the check of the published site

- **Dashed SVG lines closed up.** With `stroke-linecap: round`, each dash grows by the stroke width, so `14 6` at width 7
  is a solid line and the map key was wrong. The gap must be at least twice the stroke width (`TrailMap.tsx`, `VillageMap`).
- **Safety facts on long source pages are easy to lose.** The page of trail 11 says, near its end, that the ridge beyond
  Vânturarița Mare is closed. Read each `traseul-<n>` page to the last paragraph. All lengths, altitudes, times and winter
  rules in `content/trails/` were compared with those pages by script, with no differences.
- **English pages need English image text.** `altEn` in `content/media/*.json` and `lang` on `Hero` cover alt and credit.
- **Multi-column galleries fill in source order.** Order the images in `parcul.json` so each run of about three has a
  similar total height, or the last column stays nearly empty.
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

Logo: https://kogayon.ro/files/7013/7693/3919/logo.png. The ridge, maps, waymarks and favicon were drawn for this site.

## Open placeholders

- Office opening hours; park ticket price; date of the next guided hike; Ranger Junior 2027 camp dates.
- Activity reports for 2015 to 2018 and 2020 to 2022: not found on either site.
- Vector or larger logo.
- Permission and photographer names for the photos; only three files carry a credit.
- Confirmation of the points under "Facts where the sources disagree", and of the current state of the waymarks.
