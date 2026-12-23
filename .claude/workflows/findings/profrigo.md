# profrigo

Source: https://profrigo.ro/ (Romanian only), read on 23 December 2026. No terms page; the footer has a plain "Profrigo © 2013".
`robots.txt` keeps robots out of `/images` and a few technical folders, so the logo and the photos of the front page were not read, linked or copied.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Servicii > Service echipamente | `/servicii`, `/servicii#service` |
| Produse > Climatizare, Instalatii frigorifice | `/produse#climatizare`, `/produse#instalatii-frigorifice` |
| Galerie | A placeholder on `/despre-noi`; no photos to show yet, so not in the menu |
| Parteneri | `/parteneri` |
| Contact | `/contact`; the form stays on the official page, linked |
| Promotii / Oferte speciale (side links) | `/servicii#oferte` |
| Norme & Autorizatii (side link) | `/despre-noi#autorizatii` |
| Intrebari frecvente, Tehnologii (side links) | Left out: no text yet |

## Open placeholders

- Number and validity of the AGFR certificate; photos of works (`/despre-noi`).
- Opening hours, tax and trade register numbers (`/contact`).
- The logo: the name is set in plain type (Rubik) instead.

## Choices to confirm with the company

- The offer for maintenance has no date or price: shown with a request to phone first.
- "Over 15 years of experience" with chillers has no date, so it is left out. The founding year, 2001, is used.
- Brands: the 17 on the official partners page come first; seven more stand on its services and products pages. None is called an official partnership.
- Spelling corrected: Samsung, Güntner. Texts are written with diacritics.

## For the next site

- Without usable photos, a flat drawing of the equipment the company installs does the work of one. One wide SVG (`object-fit: cover`, anchored to the floor line) shows the whole wall on a desktop and its middle piece on a phone; the same pieces stand at the top of the inner pages.
- With few pages of text, use one page per menu group and link the dropdown entries to its sections.
- The tests need a port that is really free, and `serve.mjs` can take over ten seconds to start when many sites are built at once. Wait for the page title before testing.
- A picture above a section needs its size before it loads. With `width: auto` in the CSS the `width` and `height` attributes do nothing, and links to a section landed 176 px too low on a phone. Test section links from another page, at phone width.
