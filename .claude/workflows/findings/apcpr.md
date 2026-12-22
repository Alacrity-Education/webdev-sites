# apcpr: Asociația Producătorilor de Carne de Porc din România

Checked on 22 December 2026.

## Sources

- https://www.apcporc.ro/ (no robots.txt) and the association's campaign site https://porculromanesc.ro/ (robots.txt only excludes `/wp-admin/`). No notice about reuse, no notice of a move.
- https://www.welfarmers.com/ asks robots not to read it. It is linked, never opened; the project page uses APCPR's own text.
- Photos from both sites load on our pages. Four member logos over 200 KB have a smaller copy in `public/membri/`.
- The logo (`public/sigla.svg`, `sigla-alb.svg`, `contur-alb.svg`, favicon) is traced from the association's published JPG.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | logo |
| Prezentare APCPR | Prezentare APCPR > Despre asociație, `/prezentare-apcpr` |
| Conducerea | Prezentare APCPR > Conducerea, `/conducere` |
| Membri | `/membri` |
| Aderare | the button, `/aderare`; the form itself is linked on the official site |
| Știri | `/stiri`, each of the 16 items at `/stiri/<key>` |
| Link-uri utile | Info utile > Link-uri utile, `/linkuri-utile` |
| Contact | `/contact` |
| Sidebar, Info utile: Filiera cărnii de porc | Info utile > Studiu, `/studiu-porcul-romanesc` |
| Sidebar, Info utile: Bunăstarea animalelor | Info utile > Bunăstarea animalelor, `/bunastarea-animalelor` |
| Sidebar: Login Membri | external link, footer and `/membri` |
| Banner: Porcul românesc bine crescut | own menu item, `/porcul-romanesc-bine-crescut` |
| Termeni și condiții | not carried over |
| Banners of fairs and of the news agency | not carried over: other organisations |

The original menu is flat. Two groups were added because the label and the events, which visitors look for, would have made nine top-level items. Conferences had no page of their own; `/evenimente` gathers them from the presentation page and the news.

## Content files

- `content/news/`: one file per item. `text` lines starting with `## ` are headings and with `- ` list items. Texts are the published ones; the PORC INFO item and the opinion by European Livestock Voice are summaries and say so. Items published only as "Comunicat de presă" got a title taken from their text.
- `content/pages/`: blocks in `src/blocks/site/`, listed in `src/blocks/RenderBlocks.tsx`. `missing` draws a visible "De completat" note.

## Open placeholders

- Phone and opening hours; statute; fee schedule.
- Date, place and programme of the 2025 conference; date and place of the 2017 one.
- Whether the member list (27 logos) is complete, and each member's category.
- Label: detailed criteria, how it is granted, which shops and products carry it.

## Where official pages differ

- Civil Dialogue Groups: through Pro Agro on the presentation page, through UECBV in the release of 20 October 2025. The page gives both.
- Antibiotics: one campaign article says "fără antibiotice", the promise page "doar când e nevoie". The promise page is used.
- "70% din porcii livrați către abatoare" has no date; it is only on the presentation page, with that remark. The home page uses the dated 45% share of consumption (2024).
- Study dates: first half of 2025 in the release; May 2025, with interviews in July 2025, on the infographic. Both are given.
- The meeting with the Prime Minister is listed on 1 October 2025; the text is dated 2 October.
- The label: the announcement of 20 October 2025 speaks of the future ("vor putea utiliza", visible from 2026). No later page confirms where it is used, so the site keeps the future tense.
- Address: the written one, Str. Poiana Florilor nr. 15, is used.

## For the next site

- In zsh, `"$S:src/..."` in `git show` is read as a modifier (`:s`), and prints something else without an error. Write `"${S}:src/..."`.
- React keys made from text put Markdown links into the page data, so the search for `](` finds them. Use the index as key.
- A numbered list with its own counter needs `list-style: none` on `ol` too.
