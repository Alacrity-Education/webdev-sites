# expresso (Expresso trolleys, Cablero Steel Group, Iași)

Sources: https://expresso.ro/ (all pages), its catalogue
https://expresso.ro/res/catalog-expresso.pdf, and https://cablero.ro/contact/ (address, second phone, hours, company data).

## Original menu and where it went

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Principii | `/principii` |
| Avantaje | `/avantaje` |
| Caracteristici | `/caracteristici` |
| Produse, with 8 domains A to H | dropdown "Produse": `/produse` and one page per domain, `/produse/<domain>` |
| Contact | `/contact` |
| Catalogue (PDF, under the menu) | last entry of the "Produse" dropdown, home and `/produse`; external link |

## Choices

- Menu order and labels are kept. The dropdown is the original second level of "Produse".
- `content/globals/catalog.json` holds each model once. Cards, tables, the load ranges on the home page and the filter on
  `/produse` read from it, so they cannot disagree.
- Codes and figures are those of the catalogue; the code is the key of each model.
- Cablero Steel Group is presented as the official partner for Romania, as the catalogue says.
- Tables say "catalog 2007" in their heading and ask visitors to confirm before ordering.
- Base plates are written length × width everywhere, as in the catalogue tables. Models with two plates state the load of each plate.
- Photos are linked, none is copied. The logo and the favicon are vector shapes drawn from the logo in the catalogue.
- The footer credits EXPRESSO Deutschland GmbH for product texts and photos.
- Photos that mainly show another company's name on a vehicle or crate are left out.

## For the next site

- `Crop` in `src/components/Picture.tsx` shows one part of a linked picture: a frame with `overflow: hidden` and the whole file
  placed inside in percentages. One linked sheet of eight wheels becomes eight cards with real text, without a copy in git.
- A labelled drawing works the same way: crop off the printed text, keep the leader lines, and put numbers at their ends (`Anatomy.tsx`).
- `pdftocairo -svg` gives the exact vector logo when a catalogue holds one; keep only the paths inside the logo's box.
- A `scale` of 1.05 inside a cropped frame hides a thin border that is part of the photo.
- Code skeleton and data reader come from `site/agrimex`.

## Questions for the company

- Is the model list with codes and weights current?
- Which ramps are on offer, with what lengths and loads?
- Prices, delivery times, warranty, minimum order?
- Which address, phones, hours and e-mail should be shown for trolley orders?
- On what terms are foldable base plates offered?
