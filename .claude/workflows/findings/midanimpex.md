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

- prices (the price column holds only "-") and the date of the product tables
- strength, weight, infill concrete, declaration of performance
- opening hours; delivery, pick-up and smallest order
- a drawing of the 120 × 400 mm wall block
- larger photos: the widest published one is 860 px

## Choices

- Pieces of wall blocks: the Hungarian table says per metre, the Romanian one per m². The sizes fit m², which is used and explained on the page.
- The introduction says that all wall blocks have the same height; the tables give 200 and 190 mm. Both are on `/rolunk`, with a note.
- Pallet types stand in words only on the Romanian page (Lafarge, Euro).
- The company's form names wall blocks differently from its product page ("falazótégla", "bolțari de beton cu goluri"). The product page here gives both names.
- The tables have no unit. The drawings give the same sizes with mm or cm, so the tables here say millimetres.
- The number 0266 246 946 is published only as a fax and is shown so.
- The quantity calculator uses only the published pieces per m² or per metre and per pallet. Its note says what it leaves out.
- Own images: the lettering traced from the header picture, and the yard photo joined from the two header pictures and cropped below the text on it. All other photos are linked.

## For the next site

- Plan drawings from published sizes (`src/components/Plan.tsx`) make a sharp first screen where the photos are small. With `flex-grow` equal to the width and a fixed gap, all drawings keep one scale at every screen size.
- Photos with a white rim and round corners in the file: a frame with `overflow: hidden` and `scale: 1.09` on the picture crops the rim, without a changed copy.
- A header picture cut into slices can be joined again and give a wide photo without the text on it.
- Number fields: people type "1.000" and "1 000" for a thousand. `Number()` reads the first as 1 and refuses the second; see `src/blocks/Estimate.tsx`.
- Romanian numbers in a calculator need "de" from 20 on: "19 bucăți", "20 de bucăți", "101 bucăți".
