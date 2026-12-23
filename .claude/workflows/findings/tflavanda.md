# tflavanda

Source: https://www.tflavanda.ro/ (Romanian only). `robots.txt` closes only system folders,
among them `/cache/`, where the small copies of the photos are: link the originals under `/images/`. No terms page, a plain copyright line.

## Original menu and where each item went

The site has two menus: a bar of six items and a column of six services. Here the column is the "Servicii" dropdown.

| Original | Here |
| --- | --- |
| Home | `/` |
| Companie | `/companie-despre-noi` |
| Servicii | `/servicii` ("Toate serviciile", first in the dropdown) |
| Referinte | `/referinte` |
| Cerere Oferta | `/cerere-oferta`, the green button; it links to the company's own form |
| Contact | `/contact` |
| Column: Antreprenoriat | `/antreprenoriat-constructii` |
| Column: Productie Aluminiu | `/productie-aluminiu` |
| Column: Fatade | `/fatade` |
| Column: Hidroizolatii, luminatoare trape de fum | `/hidroizolatii-luminatoare-trape-de-fum` |
| Column: Sisteme de drenaj | `/hidroizolatii-luminatoare-trape-de-fum#drenaj` |
| Column: Structuri metalice | `/structuri-metalice` |

## Open placeholders

- Opening hours (`/contact`).
- Numbers and validity of the certificates (`/companie-despre-noi`).
- Year, size and value of the works (`/referinte`).
- Technical details for skylights, drainage and waterproofing (`/hidroizolatii-luminatoare-trape-de-fum`).

## Choices to confirm with the company

- Is the street number 253E or 252A? The site uses 253E and asks visitors to confirm it by phone.
- Which certificates are in force today? The page names ISO 9001 and ISO 14001; does the firm also hold one for occupational health and safety (OHSAS 18001 earlier, ISO 45001 now)?
- "Aproape două decenii" is quoted as published.
- Partners Schüco / Alukönigstahl and Hörmann, wood terraces, glass railings and shading: from the aluminium page and its brochure.
- Photos are captioned with a place only where the references page names it. Brochure pictures are not used.
- Logo redrawn as SVG from the published one, window and lettering side by side.

## For the next site

- Five or nine photos fill a four-column grid when the first one takes 2 x 2 places.
- A figure and its caption beside a coloured block: `display: contents` on the figure and the caption in its own grid row keep the block as tall as the photo.
- Film scans have thin black edges: crop them and commit the copy.
- `serve.mjs` on a guessed port showed another site. Ask the system for a free port (`bind` to port 0).
