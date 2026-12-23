# cromix

Source: https://www.cromix.ro/ (read on 23 December 2026). Romanian, a parts catalogue with thousands of listings.
Its working navigation is the "Categorii" column at the left of every page, so our dropdown follows that column.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Cataloage | No page here. See the questions |
| Cerere oferta | `/cerere-oferta` (highlighted button), with a link to the firm's form |
| Produse | `/produse` (search box, all makes) and the dropdown |
| Promotii | External link in the menu (the list and its prices change) |
| Service | `/service`; each album and film links to the firm's own page |
| Contact, "Despre noi" | `/contact`, section `#despre` |
| Cos de cumparaturi | External link in the footer |
| Login, Inregistrare | Customer accounts stay on the firm's site; not linked separately |
| Politica de confidentialitate | External link in the footer |
| Termeni si conditii | No page here. See the questions |
| Piese tractor, utilaje constructii, incarcator telescopic, combine | `/produse/<group>`, one page per make with all its series and models |
| Categorii piese (18) | `/produse/categorii-piese`, also on the home page |
| Piese prese de balotat (4), uleiuri (9) | `/produse/piese-prese-de-balotat`, `/produse/uleiuri` |
| Cui picon spit ciocan hidraulic (69 makes) | `/produse/cui-picon-spit-ciocan-hidraulic` |
| Piese tractor Case ... Steyr (13) | Second group of the dropdown, `/produse/piese-tractor/<make>`; the button "Toate piesele <make>" opens the firm's full list |

## Content choices

- Products and prices are not copied: every model opens its list in the firm's catalogue.
- Models are those of the 43 make pages. A series title loses the words "Tractor", "Piese" and the make; model names are as published.
- Under every list there is a request to phone or write for a part that is not in it.
- From 23 December to 7 January the open/closed line asks visitors to confirm the hours by phone.
- Every link that leaves for the firm's site is marked with an arrow, on photos and part tiles too.
- The chisel makes are plain text: parts for them are asked for by phone.
- Service pictures come from the firm's own resizer (`thumb.php?w=520&h=390&action=zc`). One picture is a cropped copy in `public/images`.
- The wordmark was rebuilt from Open Sans Bold with tight tracking (-0.06 em), which matches the published picture.

## Placeholders

- `/cerere-oferta`: delivery, payment and warranty of parts.

## Questions for the firm

- How are parts delivered and paid for, and what warranty do they have?
- Is the shop open on days between public holidays?
- Which terms of sale apply?
- Which e-mail address should customers use first?
- Which catalogues should be offered for download?
- Which makes should be listed on the Service page and on the Contact page?
- Some films are on a second YouTube channel. Should they stay on the Service page?

## For the next site

- Large catalogue without a server: one request per make gave all series and models. `content/makes/*.json` keeps the name and
  the number, and `src/utilities/catalog.ts` rebuilds the address; only 22 of about 13,000 addresses had to be stored.
- `src/components/Finder.tsx`: one box for a model or a part number. Models are found here (76 KB compressed, loaded at the first
  key or focus), anything else goes to the firm's own search.
- In zsh a command kept in a variable is not split into words. Use a function.
