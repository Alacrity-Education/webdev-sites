# indus (Indus SRL, Timișoara)

Built on 23 December 2026 for https://indus.ro/ (Romanian only).

## Original menu and where each item went

The original menu is flat, so this one is too.

| Original item | Here |
| --- | --- |
| Home | `/` |
| Spatii Comerciale | `/spatii-comerciale` |
| Depozite si birouri | `/depozite-si-birouri`, with the sections `#depozite` and `#birouri` |
| Servicii Logistice | `/servicii-logistice` |
| Contact (a panel with the contact details) | `/contact`, the highlighted button |
| Home slider: Birouri, Logistica, Depozit, Spatii Comerciale | the pages above |
| Cookie Policy (footer) | link in the footer, marked as another site |

## Questions for the company

- Which shops, warehouses and offices are free now, with what area and on what terms?
- Which e-mail address should visitors use? Until then the contact page links to indus.ro.
- What is the exact address or map point of Centrul Indus Giarmata, and the street number of Casa cu Atlanți?
- What are the office hours?
- Do the listed logistics services and the WMS still apply as described?
- Is the warehouse door 4 m wide and 4,5 m high?
- Are there newer photos?

## Choices

- Sources: the home page and the three pages named above; the contact details stand on each of them.
- Availability always comes with a request to phone.
- `src/components/Blocks.tsx`, `Site`: an area drawn as flutes, one line for every 1.000 m². The motif is the fluted column that forms the first letter of the logo; it also closes the photo on each first screen and marks list items.
- `public/logo.svg` is traced from the company's logo; the column is redrawn. `public/birou-mobilat.jpg` is a cropped, smaller copy of the company's photo `P1040694.JPG`. `public/og.jpg` uses the company's photo `poza_31.jpg`. All other photos are linked.
- Photos that show shop names large are left out.

## For the next site

- When the published photos are only 640 px wide, a first screen with the photo at about 640 px beside the text stays sharp.
- Code base: the finished site of the same trade (`ramsbusinesspark`), with its own first screen, blocks and styles. The setup took one build.
- With four short items, a phone number and a highlighted button, the bar fits from 1080 px.
