# muzeulturda: findings

Site: https://muzeulturda.webdev.alacrity.ro, branch `site/muzeulturda`. Source: https://muzeulturda.com, read on 22 December 2026. 34 HTML files: 23 pages, 9 events, and the 404 page, which Next writes twice.

## Traps in the template, and the fix

- **The 404 page of the template never reaches the visitor.** `src/app/(frontend)/not-found.tsx` sits in a route group, so Next exports its own English "This page could not be found" as `out/404.html`. Fix used here: `git mv` `layout.tsx`, `not-found.tsx`, `globals.css` and `css.d.ts` from `src/app/(frontend)/` to `src/app/`. Check with `grep -c "<your 404 title>" out/404.html`.
- **`scripts/webdev build` clears `out/`**, so a local server that points at it keeps working after each build. Do not serve from a copy.
- **`src/app/(frontend)/posts` always exports placeholder pages**, even with no posts. Delete the route if the site has its own events or news.
- **`src/blocks`, `src/heros`, `src/Header`, `src/Footer` and `src/components` cannot simply be deleted**: `src/payload.config.ts` and the collections import them, and removing them adds type errors. They stay in the branch, unrendered.
- **Type check baseline is 16 errors** (`npx tsc --noEmit | grep -c 'error TS'`), and still 16 here. The build skips type checks, so run it yourself.
- **Font glyphs**: Marcellus has no ș or ț. Archivo, the one typeface used now, has both with `subsets: ['latin', 'latin-ext']`. Check a face before designing around it.
- **zsh does not split unquoted variables**, so `cmd $LIST` passes one argument. Use `xargs -a file cmd`.
- **Lazy images are blank in full-page screenshots.** Set `loading = 'eager'` on all images and wait for `img.decode()` before capturing.

## Where to change what

| To change | Edit |
| --- | --- |
| Hours, prices, addresses, phone, rooms, collection counts | `content/globals/museum.json`, the only copy used by the hours section, tables and footer |
| Regular-hours logic behind "Deschis acum" | `src/muzeu/OpenNow.tsx` (hours are constants there too: change both). On Romanian public holidays it says to call, because the museum does not publish holiday hours; edit `FIXED` and `isHoliday` if it does |
| Menu and footer columns | `content/globals/header.json`, the only copy: the footer prints the same groups |
| A page | `content/pages/<slug with / written as -->.json`; the address comes from the `slug` field |
| An event | `content/events/<date>-<slug>.json`; without `body` it is only a line that links to `source` |
| Date of the "no upcoming event" note | `content/pages/home.json`, `content/pages/evenimente.json` |
| Tariff verification date | `checked` in `content/globals/museum.json` |
| Colours, type, layout | `src/app/globals.css` |

The "Eveniment încheiat" label is computed at build time from `end` or `start`, so a rebuild is needed after an event ends.

## Content shapes that worked

Any folder under `content/` works as a collection, and `src/data/index.ts` resolves `{"$ref":"media/N"}`. Types are in `src/muzeu/types.ts`.

```json
{"id":1,"slug":"expozitia-permanenta/epoca-romana","title":"…","_status":"published","updatedAt":"2026-12-22T00:00:00.000Z",
 "hero":{"title":"…","lead":"…","date":"108 d.Hr.","image":{"$ref":"media/5"},"caption":"…","links":[{"label":"…","href":"/…"}]},
 "layout":[{"blockType":"prose","heading":"…","tone":"rosu","anchor":"…","body":["text with **bold**, *italic*, [link](/x)"]}],
 "meta":{"title":"…","description":"…"}}
```

`hero.type` is only set on the front page (`home`), and `tone` only on the one brick-red section a page may have.

Text is plain strings with three inline marks, not Lexical JSON. It is far quicker to write and review.

Generating all pages from one Python script with small helpers was faster than editing 22 JSON files. It also allowed a check that compared every number on the site with the extracted source text.

## Reusable components (`src/muzeu/`)

- `Blocks.tsx`: `visit`, `locations`, `tariffs`, `circuit`, `prose`, `facts`, `events`, `collections`, `timeline`, `gallery`, `workshops`, `list`, `links`, `table`, `notice`, `missing`. An unknown `blockType` stops the build.
- `missing` block: a dashed box that starts with "De completat de muzeu:". Use it for every fact the source does not give.
- `OpenNow.tsx`: open or closed now, in Romanian time, with the plain hours as static text.
- `ui.tsx`: `Picture` (srcset with an 800 px copy), `Inline`, and `A`, which picks a plain or a Next link.
- `SiteMenu.tsx` with `src/app/site-menu.css`: the shared dropdown menu. The closest matching link decides which group is marked as current, so `/evenimente/de-la-potaissa-la-turda` marks Arheologie and not Evenimente.
- `ui.tsx` also has `Card`, the only card of the site, and `FortPlan`, the motif.
- `Chrome.tsx`: header and footer with the mandatory unofficial-site line.
- `src/app/(frontend)/[...slug]/page.tsx`: nested addresses from one flat folder.
- The larger images have an 800 px copy (`-800.webp`) recorded as `sizes.small` in `content/media/`, and the page they came from as `source`. `scripts/add-image.mjs` is the shared version and writes neither: for a new image, make the copy and add both fields by hand. Do not change files in `scripts/` on a site branch: the publisher on ark-luchian refuses such a branch.

## Menu

The original has a top bar (Program, Bilete și tarife, Facebook) and eight groups. Here there are seven groups in the original order and one button. Data: `content/globals/header.json`.

| Original | Here |
| --- | --- |
| Top bar: Program, Bilete și tarife | One button, "Program și bilete" → `/vizita`; the bar is gone |
| Top bar: Facebook | Footer and `/contact` |
| Despre noi, Descriere MIT (same address twice) | Despre noi > Descriere MIT → `/despre`, once |
| Scurt istoric al Turzii | Despre noi > `/istoria-turzii` |
| Evenimente | Plain link → `/evenimente` (no group in the original either) |
| Expoziții: Permanente and Temporare inside the page | Expoziții, with the same two headings: `/expozitia-permanenta`, its five themes, and `/expozitia-permanenta#temporare` |
| Colecții and its five children | Same labels and order, plus "Toate colecțiile" for the parent page |
| Educație: tabs Copii and Adulți, offer PDF | Educație: `/scoli`, `/scoli#programare`, `/scoli#alte-ateliere`, PDF on the official site |
| Arheologie: tabs Colocviu, Castru, Descărcări arheologice | Arheologie: `/castrul-roman`, `/cercetare`, `/cercetare#descarcare`, `/cercetare#colocviu` |
| Proiecte > Proiecte culturale 2024 | Merged into Arheologie as a small heading: its only project is about urban archaeology, and eight groups do not fit at 1024 px → `/evenimente/de-la-potaissa-la-turda` |
| Anunțuri | Anunțuri → new page `/anunturi`, with links to the official lists |
| Anunțuri > Formulare online | `/anunturi#formulare`, all five Word files on the official site |
| Footer: Date de interes public | Anunțuri, external link |
| Footer: Arhiva audio | Expoziții, external link; also on `/vizita` |

Added pages: Secția Etnografică is under Expoziții, Castrul roman and Cercetare under Arheologie, Echipa and Contact under Despre noi. Contact is also linked from the hours section on the front page.

Not carried over: the older `/expozitii/permanente/...` pages linked from the original's front page, because `/expozitii/` has fuller pages on the permanent themes. "Industria ceramică", one of them, announces a temporary exhibition from 2014.

At 1024 px the bar needs a smaller logo, 15 px labels and tighter padding: see the 1024–1239 px rule in `globals.css`.

## Style

- One typeface (Archivo), one brand colour (the logo's black plus brick red `#a3221b`), near-white background. Caudex, green, ochre and the grey section tone are gone.
- The front page starts with one photo, a short title and two buttons. Hours, prices and address are a plain three-column section right under it.
- One space between sections: `main` is a grid with `gap: var(--spatiu)`, so sections have no padding of their own except the brick-red one.
- One card (`Card` in `ui.tsx`) for exhibitions, collections, events, workshops and places. On phones the picture moves to the left. Long lists where only some items have a picture use that form on wide screens too (`is-rows`): stacked cards without a picture leave a tall empty box next to the others.
- One page header for every inner page: title and text at the left, picture at the right.
- One motif, the plan of the Roman fort (`FortPlan`), in the section with the fort's figures and on the 404 page.
- Removed: the black strip, the painted border, the band of collection percentages, the exhibition timeline rule, the overlapping card, alternating picture sides and the dark full-width room headers.

## Added by the check

- **Read every sentence against the source, not only the numbers.** The number comparison missed claims such as a silver inlay, "one of the best-known history paintings in Transylvania", a reopening year for the Roman rooms, a date range for a statue and centuries for coin hoards. None was on the official pages read, and all were reworded or removed. Superlatives, materials, dates in captions and "the easiest way is..." advice are where invention slips in.
- **An "open now" label must know about public holidays**, or it states something the institution never published. Test it with Playwright: `await page.clock.setFixedTime(new Date('2026-12-25T10:00Z'))` before `page.goto`.
- **Contrast over a photograph is not caught by a computed-style check.** Hide the text (`color: transparent`), screenshot each line's rectangle and read the brightest pixel: `magick line.png -colorspace LinearGray -format '%[fx:maxima]' info:`. For white text it must stay under 0.183 (body) or 0.30 (large). The front page photo has its own overlay under 768 px (`.hero-photo::before`). Measured from 320 to 1920 px, the brightest value under the title is 0.265, at 320 px.
- **A browser is available**: Playwright from `node_modules` with `executablePath: '/usr/bin/brave'`. No Playwright browser is installed.
- **The scratch folder can be shared by agents working at the same time.** Make a subfolder named after the site before saving anything.
- `keepRanges` in `src/muzeu/ui.tsx` also keeps "XIX-lea" on one line. Headings are plain strings: put U+2060 after a hyphen that must not break.
- A workshop can carry its own `contact` next to `place` in `content/pages/scoli.json`.

## Source-site notes

- The official contact page still lists older museum prices (14, 7 and 3 lei). The tariffs page (16, 8 and 4 lei) is the one used.
- The education page also shows felting, painting and wood-painting workshops without prices or details; only the eleven in the 2026–2027 brochure are listed as workshops here; the others are external links under `/scoli#alte-ateliere`.
- The official pages disagree on workshop fees: individual workshop pages show 11 and 17 lei, while the 2026–2027 brochure and the education page show 20 and 25 lei. The brochure values are used.
- The book launch was on 10 November 2026; its post is dated 11 November.
- Some titles on the source use mathematical bold Unicode letters. Normalise with `unicodedata.normalize('NFKC', text)` before searching or copying, or a search misses them.
- The logo is a transparent PNG. `public/logo.svg` and `public/logo-alb.svg` were traced from its alpha channel with potrace.

## What the brief or AGENTS.md should have said

- The 404 file must move out of the route group (see above). AGENTS.md also gives `src/app/(frontend)/globals.css` as the stylesheet; on this branch it is `src/app/globals.css`.
- The template's page types and blocks suit an agency. For an institution, expect to write new blocks and plan for it from the start.
- Say whether publicly listed staff names may be used. Here they are listed by name and post, without photos or personal addresses.

## Image sources

All images are from the museum's own site.

| Files in `public/images/` | Source page |
| --- | --- |
| `1-lapidar-stela.webp`, `2-lapidar-altar.webp`, `3-lapidar-relief.webp`, `4-sculptura-romana.webp`, `5-leu-si-eros.webp`, `6-capete-sculptate.webp`, `7-greutati-cantar.webp`, `8-jucarii-lut.webp`, `9-potaissa-sala.webp`, `10-castru-panou.webp` | https://muzeulturda.com/epoca-romana-2/ |
| `11-bucatarie-romana.webp` | https://muzeulturda.com/ |
| `12-cesti-bronz.webp`, `13-sala-preistorie.webp`, `14-usa-gotica.webp`, `15-razboi-tesut.webp` | https://muzeulturda.com/satul-preistoric-de-la-sandulesti/ |
| `16-migratii-panouri.webp`, `17-migratii-sala.webp`, `18-mormant-princiar.webp` | https://muzeulturda.com/epoca-migratiilor/ |
| `19-dieta-tablou.webp`, `20-dieta-sala.webp`, `21-bresle.webp`, `22-medieval-colt.webp` | https://muzeulturda.com/turda-intre-medieval-si-modern/ |
| `23-ratiu-birou.webp`, `24-ratiu-panou.webp` | https://muzeulturda.com/familia-ratiu/ |
| `25-celturi-bronz.webp`, `26-depozit-iara.webp` | https://muzeulturda.com/preistorie/ |
| `27-tezaur-denari.webp`, `28-sfesnic-bronz.webp`, `29-farfurie-bronz.webp` | https://muzeulturda.com/epoca-romana/ |
| `30-tripartitum.webp`, `31-carte-veche.webp`, `32-inele-tampla.webp` | https://muzeulturda.com/epoca-medievala-si-moderna/ |
| `33-mobilier-epoca.webp`, `34-mobilier-neorococo.webp` | https://muzeulturda.com/arta/ |
| `35-mobilier-mocanime.webp`, `36-mobilier-rimetea.webp`, `37-pieptar-moti.webp`, `38-pieptar-aries.webp`, `39-vas-breasla.webp` | https://muzeulturda.com/etnografie/ |
| `40-castru-ziduri.webp`, `41-castru-reenactment.webp`, `42-castru-terme.webp`, `43-castru-bastion.webp`, `44-castru-porta.webp`, `45-castru-plan.webp`, `46-principia-plan.webp`, `47-terme-plan.webp` | https://muzeulturda.com/arheologie/ |
| `48-palat-azi.webp` | https://muzeulturda.com/descriere-mit/ |
| `49-palat-1970.webp`, `50-palat-1902.webp` | https://muzeulturda.com/date-de-interes-public/ |
| `51-papusar.webp` | https://muzeulturda.com/educatie/ |
| `52-afis-casa-camarii.webp` | https://muzeulturda.com/evenimente/ |
| `53-afis-noaptea-muzeelor.webp` | https://muzeulturda.com/o-noapte-trei-lumi-istorie-vestigii-romane-si-traditii-autentice/ |
| `54-afis-constelatii.webp` | https://muzeulturda.com/expozitia-digitala-multimedia-constelatii-romanesti-traditionale/ |
| `55-afis-regina-maria.webp` | https://muzeulturda.com/expozitii/ |

Logo: https://muzeulturda.com/wp-content/uploads/2019/06/mit.png

Left out: book-launch photos with a third-party watermark, photos with recognisable children or visitors, staff portraits, the workshop poster with a personal phone number, and stock pictures of other sites.

## Open placeholders

- Opening hours of the Castrul roman and of the Secția Etnografică (not published separately).
- Hours on public holidays.
- Step-free access, parking, cloakroom, card payment.
- Photographs of the Secția Etnografică; those shown are from the collection and captioned so.
- A larger photograph of the building (the published one is 500 × 375).
- Colloquium themes for 2017, 2018 and after 2019.
- Upcoming events: none was announced on 22 December 2026.
- Prices are those set by H.C.L. 153/22.12.2025 for 2026; check them in January 2027.
