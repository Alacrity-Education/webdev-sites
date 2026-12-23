# expresso (Expresso trolleys, Cablero Steel Group, Iași)

Sources, read on 23 December 2026: https://expresso.ro/ (all pages), its catalogue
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
- Model names follow the labels on the product photos. Codes and figures come from the tables.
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

- Which models are sold today, and is there a newer catalogue?
- Which code belongs to each of these: Lider, Lider PBR, Favorit-Doggie, Universal, and the G.P.D. and F.M.D. trolleys for couriers?
- Are Flexi and Lider with code 2 015 25 the same trolley?
- Weight of model 243 814 21?
- Which ramps are on offer, with what lengths and loads?
- Prices, delivery times, warranty, minimum order?
- Are address, phones, hours and office@expresso.ro right for trolley orders?
- Are foldable base plates still offered at no extra cost?
