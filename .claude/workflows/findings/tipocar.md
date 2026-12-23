# tipocar

Read on 23 December 2026. No `robots.txt` (404), no terms page, no copyright notice. Romanian only, five pages.
Components started from `eurotag` (same trade); layout, colours, font, pictures and order of the pages are different.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Tipografia | `/tipografia` |
| Produse | `/produse`, first link of the "Produse" dropdown |
| Servici | `/servicii` |
| Contact | `/contact` |
| Two side columns with 26 products, on every page | The same 26 in the "Produse" dropdown, on the front page, at the top of `/produse` and in the footer, each linked to its section |

The four product groups (Publicitate, Birou și firmă, Cărți și școală, Evenimente și localuri) are ours; the original has two unnamed columns.
The lists on the pages are read from `content/globals/header.json`, so they cannot differ from the menu.

## Open placeholders

- Opening hours.
- Prices and execution times (the company gives them by offer).
- CUI and trade register number.
- Photos for brochures, magazines, letterheads, invitations, files and graduation leaflets, without names of pupils or classes.
- A photograph of printed books without personal names, for the front page.

## Facts and dates

- The page about the company is from July 2026; contact is from 2015; products and services from 2012 (`last-modified`).
- Free transport over 80 lei, only in Satu Mare and Carei, comes from the contact page, so it always asks visitors to phone.
- One e-mail address differs between the product and the contact page; the contact page is newer and is the one used.
- Pens and lighters appear only in the offer for 2016, and the page says so.
- The header says "Satu Mare", the registered address is in Carei. No address in the town of Satu Mare is published, so none is shown.
- The picture of a printing press in the original header is not presented as the company's equipment.
- The list under "Comenzi și oferte" and the headings in the e-mail are ours.

## For the next site

- Smaller copies of the large photos are in git. Printed samples are cropped or covered so that no personal name and no child in a photograph appears.
- Look at printed samples at the largest size that is served: graduation leaflets, book covers, posters and business cards carry names, so choose the ones without.
- The brochures picture shows brands of other companies, so it is not used.
- A logo with several touching colours is quicker to draw by hand over a 12-times enlargement than to trace.
- The photo on the first screen has a pure white background, so it stands on the coloured band without a frame.
- `Formats.tsx` draws the largest size of each process to one scale, with an A4 sheet for comparison. Useful for any print shop that publishes sizes.
- OpenStreetMap has the building with its number; `api.openstreetmap.org/api/0.6/map.json?bbox=…` gives the area at once.
