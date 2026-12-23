# karpatfa

Redesign prototype for KARPAT-FA SRL (Kárpát-Fa), Zetea, Harghita: timber houses. Source: https://karpat-fa.ro/ (Romanian, Hungarian, English).
Texts and contact data: https://karpat-fa.ro/ and
`https://web.archive.org/web/2007*/http://karpat-fa.ro/index.php?lang=ro&menu=...`. Photos are linked from karpat-fa.ro.

## Original menu and where each item went

| Original | Here (Hungarian under `/hu`) |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| În general despre casele de lemn: Casa din grinzi, Avantajele caselor din lemn, 12 argumente | dropdown "Despre casele de lemn": `/casele-de-lemn`, `/casele-de-lemn#avantaje`, `/casele-de-lemn/12-argumente`; in English the section `/en#timber` |
| Produse, and the four tiles: Case de locuit, Case de vacanță, Case de grădină, Alte construcții | dropdown "Produse", `/produse` and a page each |
| Podea, lambrie (the same table under three categories) | one page, `/produse/podea-si-lambriu` |
| Referințe (left column) | dropdown "Referințe", one page `/referinte` with a section for each group |
| Contact | `/contact` |
| Flags RO, HU, EN | `/`, `/hu` (all pages), `/en` (one page with sections) |
| "Setează ca pagina de start", "adaugă la favorite", "Noutăți" (random reference photos) | not needed |

## Questions for the firm

- Which phone numbers, e-mail address and address should be shown? Opening hours, contact person?
- Which products, thicknesses and garden house sizes should be shown, and at what prices?
- How long does a holiday house take to build?
- Sizes and materials of the shelters, playgrounds, well houses, garages and carports?
- Place, year and size of each reference; is "Kamor" a guesthouse that may be named?
- Which photos should be shown, and is there a vector file of the logo?

## Choices

- The logo is redrawn: the red roof over the grey name. The same roof stands over the first photo and nowhere else.
- Colours: the red and the grey of the logo, white and pale greys; the footer is pale.
- Photos stay inside the page column.
- Reference photos are grouped by what they show; the names Zsámbék, Sikaszó and Kamor are the firm's.
- A house stands in one group only: the natural-wood cabin with a porch is a holiday house, as in the firm's gallery.
- General statements about timber (durability, fire, earthquakes, fixed price) stand only on the pages about timber houses, in the firm's words, not on the home page. The sentence about thermal rules in force is left out.
- The Hungarian texts of "A gerendaház", its advantages and the 12 points follow the Romanian ones.
- The year 2007 and a request to confirm stand beside the contacts on every page, in the three languages (`dated` in `src/i18n.ts`).

## For the next site

- Boards and ground areas can be drawn to scale from a plain table: `src/blocks/Boards.tsx`, `src/blocks/Areas.tsx`.
- Three languages, one of them with a single page: pages share a `key`, and `versionsOf` in `src/data/site.ts` feeds the switch and `hreflang`; a missing version leads to that language's front page.
- Code started from the `nokiplast` branch.
