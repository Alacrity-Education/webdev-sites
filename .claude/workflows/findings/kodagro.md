# kodagro (KODAGRO SRL, Gănești, Mureș)

Source: https://kodagro.ro/, read on 23 December 2026. Five menu pages and one project page, Romanian only.
No robots.txt rules, no terms page, a plain "all rights reserved" line in the footer, no notice of a move.

## Original menu (flat, no groups) and where it went

| Original | Here |
| --- | --- |
| Prima pagina | `/`: products, seed, machines, short history |
| Prezentare | `/prezentare`: history, crops per year, "Despre agricultură" shortened |
| Plan de dezvoltare | `/plan-de-dezvoltare`: objectives, areas per year |
| Galerie foto | `/galerie-foto`: photos in four groups, three films |
| Contact | `/contact`: company data; the form is linked, not copied |
| Box on the home page: Dezvoltarea societății Kodagro Srl | `/proiect-european`, linked from the home page, the plan and the footer |

## Choices

- Code skeleton from `site/agrimex`. Own blocks: `Areas` (table that becomes a list per crop on a phone), `Chart`, `Gallery`, `Videos`, `Project`, `Call`.
- Logo traced with `potrace` from the banner of the official site; its fine lines are redrawn as strokes. The ear alone is the motif of the title bands.
- First screen: the wheat field the firm uses as page background, cropped to 2:1 and resized. The other photos are linked.
- Photos are cropped to 3:2 with CSS. One photo of ploughed land is left out.
- Areas: the crop table and the chart differ for 2011 (597 and 610 ha) and 2012 (722,35 and 730 ha). Each page uses its own source; the home page uses the table.
- Crop lists differ between pages: the home page lists what is sold (2022), Prezentare what was grown (2012). Each carries its date.
- Seed is stated for wheat only.
- E-mail: the contact page's address is used; the 2022 project notice has another one.
- Dates of the pages (HTTP `Last-Modified`): home 19 December 2022, project 21 December 2022, contact 2 August 2021, the other three 12 September 2012.
- The machine list on the home page is partial: the official page names four and its full list is not available. The placeholder on Prezentare says so.
- The place is Gănești, as on the official site; no village is named there.

## Open placeholders

Opening hours and mobile number; seed varieties, packs, prices, quantities and delivery; crops and areas today;
full list of machines; what became of the 2012 plan (storage, silos).

## For the next site

- Dark text on the sky of a landscape photo needs no overlay. Crop the photo so the horizon sits at about 55% of its height, then the text fits above it at every width.
- For a gallery of landscape and upright photos: 3:2 cells, upright ones over two rows, and a multiple of three cells per group.
- Films: a button that loads the YouTube frame only when pressed keeps the page light. `autoFocus` does nothing on an `iframe`: focus it with a `ref`, or the keyboard loses its place.
- `contrast.mjs` reports the figures above the chart columns (2.83). They stand on the pale background, not on the green: false alarm.

## Questions for the company

- Which area figures are right: 597 and 722.35 ha (crop table) or 610 and 730 ha (chart) for 2011 and 2012? The home page uses the table.
- Should the bank account be shown? It was left out.
- Is the wheat seed certified, and for which lots? The pages say "sămânță de grâu".
