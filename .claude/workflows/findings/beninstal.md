# beninstal

Source: https://www.beninstal.ro/ (Romanian only, read on 23 December 2026). `robots.txt` allows everything; no terms page.
Code structure taken from `site/vasistas`, the gallery with enlarged photos from `site/consrep`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` (label "Acasă") |
| Servicii | `/servicii` |
| Utilaje | `/utilaje` |
| Agremente | `/agremente` |
| Clienti | `/clienti` (with the "clienți fideli" from the original front page) |
| Articole (dropdown: Media) | Dropdown: Toate articolele `/articole`, Media `/articole/media`, Video `/articole/media#video` |
| Contact | `/contact` |

- Five articles have their own page under `/articole/`. "Foraje orizontale de subtraversare" has only a title; its subject is `/servicii`.
- "Video", reached from a card on the original front page, is a section of Media with a link to YouTube.
- Not brought over: newsletter form, Facebook button.

## Open placeholders

- Opening hours (`/contact`).
- Certificates and railway authorisation in force today (`/agremente`).
- Date of the equipment list (`/utilaje`).
- Year, town, diameter and length of the works in the photos (`/articole/media`).

## Choices to confirm with the company

- Address: Str. Macilor nr. 9, from the contact page. The scanned certificates (2010) and the railway authorisation (2014) give Str. Republicii nr. 4/A.
- Diameters and lengths are per method, from "Tipuri de foraje orizontale", "Tehnica forajului orizontal" and "Foraj pneumatic". "Tehnica" also gives 600 mm for GRUNDODRILL units, which are not in the equipment list; that sentence is left out.
- The Vermeer D100x140 is only in the picture slider, without a tonnage, so it is not in the table.
- The list gives the rigs' "tf" without saying what it measures. The column is headed "Forță".
- "Buldoexcavator" is followed by "Apahida 93A" in the list; meaning unclear, left out.
- Left out: comparisons with competitors (prices, speed of work), the claim about speed restrictions in building permits, the "90%" share of crossings (no year), the IBAN.
- Client names are written as published, with diacritics added.

## Pictures

- Works: linked, in the two sizes the site serves (`/700/700/` and `/0/0/`). The rig pictures on "Utilaje" show other firms' marks or look like catalogue pictures and are not used.
- Logo redrawn as SVG from picture 315. Its drill head, at the end of the "E", is the motif: front page drawing, footer, list marks, favicon.
- The front page drawing is `src/components/Scene.tsx`: one version for wide screens and one for phones, so the labels stay readable.

## For the next site

- An entry animation on an SVG drawing can be missing from full-page screenshots. A still drawing is safer.
- Put U+00A0 between number and unit in tables: at 320 px "11 tf" broke in two.
