# scorpionsecurity

Source: https://scorpionsecurity.ro/ (Romanian only), read on 23 December 2026. Every page asks visitors to confirm by phone.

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

## Questions for the company

- What is the validity of the operating licence no. 0437/P (`/despre-noi`)?
- How should the last four services in the table above be described, which area is served and what is the response time (`/servicii`)?
- Which clients may be named, how are their names spelled, and which service does each receive (`/portofoliu`)?
- What are the opening hours, dispatch phone number and privacy information (`/contact`)?

## Choices to confirm with the company

- Prices: per hour and per post, without VAT, negotiable; no figures.
- Not used: the offer of a free video system, the bank account and the company's superlatives about itself.
- The address is written as on the contact page. The map link is a street search and says so.
- The licence is shown as no. 0437/P, from 2005, renewed on 10 February 2011.
- Client names are kept as published.
- "ISO 9001" is mentioned for the equipment.

## Pictures

- The scorpion is redrawn from the emblem in the banner (`public/scorpion.svg`).
- Three of the four photos of the company's slide show are used, as converted copies, never wider than their 500 px. One is cropped at the top to leave out other companies' signs.

## For the next site

- An emblem laid over a photograph can still be traced: subtract the stronger of green and blue from red, enlarge 12 times, blur slightly, threshold, `potrace`, then drop the paths outside the emblem.
- When only small photos exist, the emblem drawn large on a flat brand colour makes a sharp first screen.
- `site-menu.css` splits a panel with more than eight links into two columns and mixes the order when it has a heading. Nine links fit in one column: see `.sm-panel[data-long]` in `globals.css`.

## Final check

- `public/_redirects` is deleted: the publisher does not accept redirect rules. Old addresses are not forwarded.
