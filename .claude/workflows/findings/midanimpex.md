# midanimpex

Redesign proposal for MIDAN IMPEX SRL (Kft.), Vlăhița / Szentegyháza, Harghita: concrete formwork, wall, pillar and chimney blocks.
Source: https://midanimpex.ro/ (5 pages in Hungarian and in Romanian), read on 22 December 2026. `www.boltaridecofraj.ro` shows the same site.

## Original menu and where each item went

The original menu is flat and opens in Hungarian, so Hungarian is at `/` and Romanian under `/ro`. The menu stays flat.

| Original | Here |
| --- | --- |
| Rólunk / Despre noi (also the front page) | `/rolunk`, `/ro/despre-noi`; the front page is new and uses only facts from the inner pages |
| Termékeink / Produse | `/termekeink`, `/ro/produse`: the four groups in the same order, with links to each |
| Felhasználás / Aplicabilitate | `/felhasznalas`, `/ro/aplicabilitate`: all eight photos with the original captions |
| Árajánlat / Ofertă de preț | `/arajanlat`, `/ro/oferta-de-pret`: phone first, then the company's own form, which is linked and not copied |
| Kapcsolat / Contact | `/kapcsolat`, `/ro/contact` |

## To be supplied by the firm

- prices; date of the product tables
- strength, weight, infill concrete, declaration of performance
- opening hours; delivery, pick-up and smallest order
- a drawing of the 120 × 400 mm wall block
- larger photos

## Choices

- Pieces of wall blocks are given per m².
- The product page gives both names used for the wall blocks.
- Sizes are in millimetres.
- 0266 246 946 is shown as a fax.
- The quantity calculator uses only the published pieces per m² or per metre and per pallet. Its note says what it leaves out.
- Own images: the lettering traced from the header picture, and the yard photo joined from the two header pictures and cropped below the text on it. All other photos are linked.

## For the next site

- Plan drawings from published sizes (`src/components/Plan.tsx`) make a sharp first screen where the photos are small. With `flex-grow` equal to the width and a fixed gap, all drawings keep one scale at every screen size.
- Photos with a white rim and round corners in the file: a frame with `overflow: hidden` and `scale: 1.09` on the picture crops the rim, without a changed copy.
- A header picture cut into slices can be joined again and give a wide photo without the text on it.
- Number fields: people type "1.000" and "1 000" for a thousand. `Number()` reads the first as 1 and refuses the second; see `src/blocks/Estimate.tsx`.
- Romanian numbers in a calculator need "de" from 20 on: "19 bucăți", "20 de bucăți", "101 bucăți".

## Questions for the company

- Are the pieces of wall blocks per m²?
- Which heights do the wall blocks have?
- Which pallet types are used today?
- Is 0266 246 946 also a telephone number?
