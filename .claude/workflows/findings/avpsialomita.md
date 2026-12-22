# avpsialomita

Source: http://www.avpsialomita.ro/ (Romanian only), read on 22 December 2026.

## Limits on reading

`robots.txt` allows the pages and excludes `/images/`, where all documents, photos, maps and the logo are.
Nothing under `/images/` was opened. Documents are links for visitors. Automatic checks must not request them.
Dates of the general meetings are printed on `/index.php/statut/convocatoare`, an open page that is only linked from the menu script; those of the Cocora group on `/index.php/cocora`.
No photos are used: `public/balta.svg` and `public/semn.svg` are our own drawings, and the colours are ours, not taken from the logo.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Documente asociatie | group; its page is `/documente`, the statute is also in the menu |
| - Convocatoare | `/documente/convocatoare` |
| Vanatoare | group |
| - Fonduri gestionate | `/vanatoare/fonduri-gestionate`, with one page for each of the 16 grounds; the Cocora page also links the two 2017 papers of its group |
| - Cotizatii membri | `/vanatoare/cotizatii-membri` |
| - Hotarire cotizatii suplimentare, Hotarire tarife, Tarife 2020 | links to the official documents |
| - Model cerere tip | `/vanatoare/model-cerere-tip` |
| Pescuit | group |
| - Bazine | `/pescuit/bazine`, plus the waters named only on "Organizare" |
| - Regulament pescuit, Hotarire cotizatia anuala | links to the official documents |
| - Cotizatii membri | `/pescuit/cotizatii-membri` |
| Galerie foto | link to the official gallery |
| Contact | `/contact` (header button) |

Left out: contact form and newsletter form (nothing can be submitted here), the 2020 pandemic notice, except the payment wording, shown with its year.

## Open placeholders

- Current hunting and fishing fees, tariffs and payment deadline
- Seasons, permit steps and required documents
- Fishing rules and closed periods as text
- Opening hours of the office and of the two shops
- General meetings after April 2024
- Number of members
- Logo and photos

## Differences between official pages

- Members: 1430 in total, but 950 hunters and 380 anglers (1330). Shown as "to be confirmed".
- The fee for 2018 has a deadline of 31.03.2017. Shown as published, with a note.
- Register number: 25/04.10.1997 on the home page, J.S. 25/1567/1997 on the contact page. Both shown.
- The Fetești shop is at "Banca Comerciala" on one page and "Bara Comerciala" on another. Only the street and the market are shown.
- Ground 2 Cegani: the printed subtotal does not match its parts. Subtotals are not shown; the parts add up to the printed total.
- The page "Bazine" lists six waters, "Organizare" also the Borcea branch, Alionte and the irrigation canals.

## For the next site

- Look at the bottom of every sub-page: the two Cocora papers sit under the table and were missed at first.
- The hunting ground pages are generated from `content/fonds/*.json` in `src/site/content.ts`.
- `Table` in `src/site/Blocks.tsx` stacks its rows below 720 px and keeps the table roles.
