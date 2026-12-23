# apcpr: Asociația Producătorilor de Carne de Porc din România

Checked on 22 December 2026.

## Sources

- https://www.apcporc.ro/ (robots.txt allows reading) and the association's campaign site https://porculromanesc.ro/ (robots.txt allows the pages used).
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

The original menu is flat. Two groups were added because the label and the events, which visitors look for, would have made nine top-level items. `/evenimente` gathers the conferences from the presentation page and the news.

## Content files

- `content/news/`: one file per item. `text` lines starting with `## ` are headings and with `- ` list items. Texts are the published ones; the PORC INFO item and the opinion by European Livestock Voice are summaries and say so. Items published only as "Comunicat de presă" got a title taken from their text.
- `content/pages/`: blocks in `src/blocks/site/`, listed in `src/blocks/RenderBlocks.tsx`. `missing` draws a visible "De completat" note.

## Questions for the association

- Phone and opening hours; statute; fee schedule?
- Date, place and programme of the 2025 conference; date and place of the 2017 one?
- Is the member list (27 logos) complete, and what is each member's category?
- Label: detailed criteria, how it is granted, which shops and products carry it?
- Is the representation in the Civil Dialogue Groups through Pro Agro, through UECBV, or both? The page gives both.
- What should the site say about antibiotics? "doar când e nevoie", from the promise page, is used.
- Which year is "70% din porcii livrați către abatoare" from? The home page uses the 45% share of consumption (2024).
- When was the study done? The dates of the release and of the infographic are both given.
- Was the meeting with the Prime Minister on 1 or 2 October 2025? 1 October is listed.
- Where is the label used now? The site keeps the future tense of the announcement of 20 October 2025.
- Which address should be shown? Str. Poiana Florilor nr. 15 is used.

## For the next site

- In zsh, `"$S:src/..."` in `git show` is read as a modifier (`:s`), and prints something else without an error. Write `"${S}:src/..."`.
- React keys made from text put Markdown links into the page data, so the search for `](` finds them. Use the index as key.
- A numbered list with its own counter needs `list-style: none` on `ol` too.
