# pergolealuminiu

Redesign proposal for Pergole Aluminiu: aluminium pergolas and entrance canopies.
Source: https://pergole-aluminiu.ro/, read on 23 December 2026. Romanian only, as the original. No `robots.txt` and no terms page; the footer has a plain copyright line.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Logo and home page (same text as Despre noi) | `/`, a front page of its own |
| Despre noi | `/despre-noi` |
| Contact | `/contact` |
| Side box "Pergole aluminiu": Pergole aluminiu moderne, Pergole aluminiu clasice | menu group with the same name: `/pergole-aluminiu#moderne`, `/pergole-aluminiu#clasice` |
| Side box: Copertine aluminiu moderne, Copertine aluminiu clasice | same group: `/copertine-aluminiu#moderne`, `/copertine-aluminiu#clasice` |
| 12 product pages, each a name and one picture | a card each, with the picture enlarged on click and an e-mail link that names the model |

## To be supplied by the firm

- phone, address, opening hours
- legal name, seat, tax number
- dimensions, colours, materials of each model, prices
- delivery, fitting, lead times, guarantee, area served
- photos of completed works, with place and year

## Choices

- The site states no legal name and no town, so neither is given here.
- The firm says it offers "solutions": it is not called a manufacturer, and fitting is not promised.
- The pictures are called "imagini", never completed works: the site does not say where they were taken.
- The lines under each name say only what the picture shows. The material of the canopies is not stated per model.
- "Simplă" is our word for the two pergolas whose name has no addition.
- The list of what to send for an offer is ours and is marked as orientative.
- All pictures are linked. The logo is traced from the published PNG; the footer shows it in white.

## For the next site

- When every product is one picture and a name built from two properties, those properties make a picker for the first screen (`src/components/Picker.tsx`): style and variant lead to a real product, and what does not exist is disabled with a reason. Two radio groups give the keyboard for free. The other pictures are fetched when the visitor starts to choose.
- Pictures of at most 640 px: rows at equal height (`flex: ratio 1 0` on each card) show them uncropped, side by side, close to their real size.
- `display: contents` on the text column lets the picture sit between the title and the choice on phones.
- A copy button beside a `mailto:` link helps visitors without an e-mail program.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources, dates and open points stand here only (official pages read on 23 December 2026).

- `content/pages/contact.json`
  - Pe site-ul firmei sunt publicate numai adresa de e-mail și adresa web.
  - Datele sunt cele de pe pagina [Contact](https://pergole-aluminiu.ro/contact/) a firmei, citită pe 23 decembrie 2026.
- `content/pages/copertine-aluminiu.json`
  - Firma nu le publică pe site. Cereți-le prin e-mail pentru modelul ales.
  - Modelele și imaginile sunt cele publicate de firmă pe paginile [Copertine aluminiu moderne](https://pergole-aluminiu.ro/copertine-aluminiu-moderne.html) și [Copertine aluminiu clasice](https://pergole-aluminiu.ro/copertine-aluminiu-clasice.html), citite pe 23 decembrie 2026.
- `content/pages/despre-noi.json`
  - Textul este cel de pe pagina [Despre noi](https://pergole-aluminiu.ro/despre-noi/) a firmei, citită pe 23 decembrie 2026.
- `content/pages/home.json`
  - După paginile firmei, citite pe 23 decembrie 2026: [Despre noi](https://pergole-aluminiu.ro/despre-noi/), [Pergole aluminiu moderne](https://pergole-aluminiu.ro/pergole-aluminiu-moderne.html), [Pergole aluminiu clasice](https://pergole-aluminiu.ro/pergole-aluminiu-clasice.html), [Copertine aluminiu moderne](https://pergole-aluminiu.ro/copertine-aluminiu-moderne.html), [Copertine aluminiu clasice](https://pergole-aluminiu.ro/copertine-aluminiu-clasice.html).
- `content/pages/pergole-aluminiu.json`
  - Modelele și imaginile sunt cele publicate de firmă pe paginile [Pergole aluminiu moderne](https://pergole-aluminiu.ro/pergole-aluminiu-moderne.html) și [Pergole aluminiu clasice](https://pergole-aluminiu.ro/pergole-aluminiu-clasice.html), citite pe 23 decembrie 2026.
