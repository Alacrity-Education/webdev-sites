# palatulcopiilorbacau: findings

## Where time was lost, and the fix

- **404 page was Next's own, in English, without `lang`.** `not-found.tsx` inside the route group `src/app/(frontend)/` is not used for unmatched addresses in the static export. Fix: move every route file from `src/app/(frontend)/` to `src/app/` and update `components.json`. Two comments in `scripts/bundle-static-assets.mjs` still name the old path.
- **Shell globs and brackets.** The shell is zsh: quote `'src/app/[slug]/page.tsx'`, and quote or avoid `--include=*.html`. An unmatched glob aborts the command.
- **`git rm` of everything in `public/` removes the directory.** Run `mkdir -p public` before writing the new favicon.
- **Deleting `src/blocks/Form/Map` adds type errors** in `src/blocks/Form/Component.tsx` even when no page uses the form. Here the import was replaced with `@/components/Map/MapClient`, shown only when coordinates are given.
- **`word-hyphen` breaks.** Browsers break "Alege-ți", "într-o" and "site-ul" after the hyphen, and may start a line with an en dash. `tipo()` in `src/palat/Text.tsx` inserts a word joiner (U+2060) and no-break spaces. It also keeps "1 iulie" together.
- **Checking only 375 and 1440 px missed two faults** seen at 768 and 1024 px (oversized discs, headline broken in three). Take one extra screenshot at each.

## What to change for what

| To change | Edit |
| --- | --- |
| A circle: teacher, age, description, drawing | `content/cercuri.json` (`nume` is the display name, `oferta` the name in the official offer) |
| Addresses, coordinates, building text | `content/locuri.json` |
| Areas and their colours | `content/domenii.json` |
| News | `content/noutati.json` (newest first; `/noutati/<slug>` is generated) |
| Page text and block order | `content/pages/<slug>.json` |
| Menu, footer links | `content/globals/header.json`, `content/globals/footer.json` |
| Site name, tagline | `src/utilities/siteMetadata.ts` |
| Colours, type, layout | `src/app/globals.css` (plain CSS; Tailwind is not imported) |
| Hero disc positions | `src/palat/asezare.ts` (percentages; `mare` from 640 px up, `mic` below) |

`/cercuri/<slug>` and `/noutati/<slug>` come from `src/app/cercuri/[cerc]/page.tsx` and `src/app/noutati/[stire]/page.tsx`.

## Content shapes that worked

- Page: `{"id", "slug", "title", "_status": "published", "hero": {"type": "none"}, "layout": [{"blockType": "antet", ...}], "meta": {"title", "description"}}`.
- Block types: `erou`, `antet`, `pasi`, `domenii`, `cercuri`, `harta`, `citat`, `stiri`, `text`, `fapte`, `istoric`, `case`, `proiecte`. Their fields are the prop types in `src/blocks/palat.tsx`. An unknown type fails the build in `src/blocks/RenderBlocks.tsx`.
- Text is plain strings with `**bold**` and `[label](url)`, drawn by `T` in `src/palat/Text.tsx`. This avoids Lexical JSON.
- A gap: `"lipsa"` on a `fapte` row or `text` block draws a dashed "De completat" box.
- Header and footer keep the original `{"$ref": "pages/N"}` links, so a removed page still fails the build.
- Lists used by several pages (circles, places) are flat JSON imported in `src/palat/date.ts`, with types there.

## Build and publish

- `scripts/webdev ship "message"` commits with only that message. When a trailer is required, run `git commit` first and then `scripts/webdev ship`.
- The first publish waited for the certificate and then succeeded.
- `npx tsc --noEmit` stays at 16 errors. The error text reorders between runs, so compare file, line and code, not whole lines.

## Reusable

- `src/palat/Desen.tsx`: drawings of activity objects on a 200 x 200 grid (guitar, bulb, compass, masks, judo jacket, handball goal and others).
- `src/palat/Disc.tsx`: `Disc` (coloured disc, optional name along the rim) and `Lant` (paper chain of linked figures).
- `src/palat/Cautator.tsx`: list with two filters kept in the address (`?loc=&domeniu=`). The full list is in the exported HTML, so it works without JavaScript.
- `Harta` in `src/blocks/palat.tsx`: small map from latitude and longitude, with no map service.
- `Lipsa` in `src/palat/Text.tsx`: the marked placeholder.

## What the instructions should have said

- That `not-found.tsx` must sit at `src/app/` for the exported 404.
- That blocks may take plain strings; Lexical is needed only for the original blocks.
- To take screenshots at 768 and 1024 px as well.
- Which original components may be deleted when unused. The original blocks and Payload files remain in `src/`, unused by this site.

## Sources

- All text comes from public pages and PDFs on https://www.palatulcopiilorbacau.ro, read on 22 December 2026. Main ones: the enrolment page 2026-2027 and its form; the institutional development project 2025-2029 (history, buildings, pupil numbers); the pages of each circle; the project pages.
- No photograph is used. All pictures are SVG drawn for this site. The five-figure logo is a redrawing, not the original file. `public/og.png` was rendered from the same drawings.
- Fonts: League Spartan and Andika, from Google Fonts through `next/font`.
- The Google Maps links are searches built from the addresses. They were not opened.

## Added by the check

What a crawl and an overflow test do not find; each was found by reading the pages against the saved sources.

- **Tidied names against an instruction to copy names.** The site told parents to write the circle's exact name on the form, but 13 display names were rewritten ("Pictură și desen" for "Pictură / Desen"). Now each circle page has a "Denumirea din ofertă" row from `oferta`. When a source says a name must be copied exactly, keep the original string as its own field.
- **A placeholder the source could fill.** The contact page gives the Facebook page only by name, but the project pages link to its posts, so the address was in the saved HTML. Search all downloaded pages for `facebook.com/`, `instagram.com/` and `maps` before reporting a contact detail as missing.
- **An unsupported detail.** "În centrul orașului" had no source and was removed. For each adjective or place detail in the copy, search the saved sources for it.
- **A caveat shown on one page only.** The unconfirmed Moinești address had its note on Contact and Despre, not on the home list or circle pages. `nota` in `content/locuri.json` is now used in all four places.
- **"Same circle" was matched by drawing**, so Pictură and Pictură de șevalet were called the same. The heading now says "Cercuri asemănătoare".
- Year and hour ranges broke after the dash on phones ("2026–" / "2027"). `tipo()` now keeps them together, also inside `Lipsa`.
- The eTwinning School 2024-2025 title is stated only in the header image of the official site, not in any text. Look at the header image, not only the HTML.
- Useful order: crawl the live sitemap, screenshot, then compare `content/*.json` with the sources. The third step found nearly everything.

## Open placeholders

- Timetable for 2026-2027 (the last one published is for 2021-2022).
- Addresses of the clubs in Onești and Târgu Ocna; confirmation of the one in Moinești, found only in an older text.
- Friday hours of the secretariat: the official page gives two different closing times.
- Photographs of the buildings and rooms, without recognisable children.
- Age limits for most circles.
- Descriptions for 13 circles: Dans modern, Educație rutieră, Handbal 1, Judo, Muzică folk, Pictură de șevalet and Teatru (Bacău); Atelierul fanteziei and Sculptură (Buhuși); Muzică și dansuri populare and Protecția mediului (Moinești); Muzică vocal-instrumentală (Onești); Pictură (Târgu Ocna).
- To confirm: Informatică and Canto are in the official menu but not in the 2026-2027 offer. Some descriptions were written by earlier coordinators.
