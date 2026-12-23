# scorpionsecurity

Source: https://scorpionsecurity.ro/ (Romanian only), read on 23 December 2026. There is no `robots.txt` (404) and no terms page. The footer has a plain copyright line for 2013, without conditions on reuse. The company's texts date from 2013, so every page asks visitors to confirm by phone.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Servicii | dropdown "Servicii", first link "Toate serviciile" (`/servicii`) |
| Pregatire | `/pregatire` |
| Portofoliu | `/portofoliu` |
| Contact | `/contact` |

The side list "Servicii", on every original page, became the dropdown, in the same order:

| Original | Here |
| --- | --- |
| Monitorizare, Interventie rapida | `/servicii#monitorizare` (one text for both) |
| Servicii tehnice | `/servicii#servicii-tehnice` |
| Paza | `/servicii#paza` |
| Escorta VIP, Transport valori | `/servicii#escorta` (one text for both) |
| Monitorizare flota auto | `/servicii#flota-auto` |
| Securitatea informatiilor | `/servicii#securitatea-informatiilor` |
| Telecomunicatii securizate | `/servicii#telecomunicatii` |
| Solutii de securitate | `/servicii#solutii` |

"Galerie foto", from the site map list, is a section of `/despre-noi`, linked from the footer. The sections of `/servicii` follow the order of the original page, which starts with guarding.

## Open placeholders

- Current validity of the operating licence 0437/P (`/despre-noi`).
- Description of the last four services in the table above; area served; response time (`/servicii`).
- Current client list, exact spelling of the names, service provided to each (`/portofoliu`).
- Opening hours, dispatch phone number, privacy information (`/contact`).

## Choices to confirm with the company

- The hourly price range of 2013 is left out as too old. Kept: priced per hour and per post, without VAT, negotiable.
- The offer of a free video system in the banner has no date or conditions, so it is left out. So are the bank account and the company's superlatives about itself.
- The address appears as "Str. Botorca" and "Str. Intrarea Botorca"; the fuller form of the contact page is used. The map link is a street search and says so.
- The licence is written "0437/P" and "0437/p/2005": shown as no. 0437/P, from 2005, renewed on 10 February 2011.
- Client names are kept as published, also "Tranding" and "Tawers", which look like typing errors.
- Among the laws on training, Law 17/1996 (since replaced) and "HG 1010" (no year given) are left out.
- "ISO 9001" describes the equipment, not a certificate of the company.
- Diacritics added.

## Pictures

- The scorpion is redrawn from the emblem in the banner (`public/scorpion.svg`).
- Three of the four photos of the company's slide show are used, as converted copies, never wider than their 500 px. One is cropped at the top to leave out other companies' signs. The fourth shows another company's van and is left out.

## For the next site

- An emblem laid over a photograph can still be traced: subtract the stronger of green and blue from red, enlarge 12 times, blur slightly, threshold, `potrace`, then drop the paths outside the emblem.
- When only small photos exist, the emblem drawn large on a flat brand colour makes a sharp first screen.
- `site-menu.css` splits a panel with more than eight links into two columns and mixes the order when it has a heading. Nine links fit in one column: see `.sm-panel[data-long]` in `globals.css`.

## Final check

- `public/_redirects` is deleted: the publisher does not accept redirect rules. Old addresses are not forwarded.
