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

- Five articles have their own page under `/articole/`. "Foraje orizontale de subtraversare" leads to `/servicii`.
- "Video", reached from a card on the original front page, is a section of Media with a link to YouTube.
- Not brought over: newsletter form, Facebook button.

## Open placeholders

- Opening hours (`/contact`).
- Certificates and railway authorisation in force today (`/agremente`).
- Equipment available today (`/utilaje`).
- Year, town, diameter and length of the works in the photos (`/articole/media`).

## Choices

- Address: Str. Macilor nr. 9, from the contact page.
- Diameters and lengths are given per method.
- The "tf" of the rigs stands under the heading "Forță".
- Client names are written with diacritics.

## Pictures

- Works: linked, in the two sizes the site serves (`/700/700/` and `/0/0/`).
- Logo redrawn as SVG from picture 315. Its drill head, at the end of the "E", is the motif: front page drawing, footer, list marks, favicon.
- The front page drawing is `src/components/Scene.tsx`: one version for wide screens and one for phones, so the labels stay readable.

## For the next site

- An entry animation on an SVG drawing can be missing from full-page screenshots. A still drawing is safer.
- Put U+00A0 between number and unit in tables: at 320 px "11 tf" broke in two.

## Questions for the company

- Which equipment is in use today, and is the Vermeer D100x140 part of it?
- Does "tf" mean the pulling force of the rigs?
- Which address should the documents and the site show?
- Which certificates and railway authorisation are in force?
