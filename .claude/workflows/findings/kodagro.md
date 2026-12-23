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
- Areas: the crop table and the chart differ for 2011 (597 and 610 ha) and 2012 (722,35 and 730 ha). Both pages say so; the home page uses the table.
- Crop lists differ between pages: the home page lists what is sold (2022), Prezentare what was grown (2012). Each carries its date.
- Certified seed is stated for wheat only.
- E-mail: the contact page's address is used; the 2022 project notice has another one.
- The place is Gănești, as on the official site; no village is named there.

## Open placeholders

Opening hours and mobile number; seed varieties, packs, prices, quantities and delivery; crops and areas today;
full list of machines; what became of the 2012 plan (storage, silos).

## For the next site

- Dark text on the sky of a landscape photo needs no overlay. Crop the photo so the horizon sits at about 55% of its height, then the text fits above it at every width.
- For a gallery of landscape and upright photos: 3:2 cells, upright ones over two rows, and a multiple of three cells per group.
- Films: a button that loads the YouTube frame only when pressed keeps the page light.
