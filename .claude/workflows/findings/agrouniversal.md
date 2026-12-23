# agrouniversal

Source: https://www.agrouniversal.ro/ (read on 23 December 2026). Farm machinery and parts, Carei, Satu Mare county.
Romanian only. 50 pages, about 330 pictures.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | Acasă `/` |
| Servicii | `/servicii` |
| Categorii produse (19 items) | dropdown in the same order, "Toate categoriile" `/produse`, one page each `/produse/<slug>` |
| Top produse (13 maker links) | dropdown "Top produse", `/marci`; each entry leads to that maker's machines here or to its part of `/marci`. The three Mecanica Ceahlău entries are one |
| Utilaje pe stoc (7 items) | dropdown to the sections of `/utilaje-pe-stoc`; one page per machine `/utilaje-pe-stoc/<slug>`. "Cisterne" added, because a tanker is in stock |
| Despre noi | `/despre-noi` |
| Contact | `/contact`; the form is linked, not copied |
| Home page: Green Line banner | `/seko-green-line`, also in the "Categorii produse" dropdown |
| Home page: two promotions | `/oferte-promotionale`, also in the "Utilaje pe stoc" dropdown |
| Search box | search on `/produse` |
| Cookie page | linked in the footer |

## Content choices

- 191 models and 21 stock machines are data: `content/catalog/*.json` (one file per category) and `content/stock/*.json`.
- Table headings and feature lists are in Romanian; figures are those published. Tables published as pictures were transcribed by eye.
- In the Rinieri tables, columns marked only by a symbol are shown where the symbol is clear, and left out otherwise.
- Arbos 5100 and Arbos 122 CP show the figures of their own tables only; the series' maximum power and torque are left out.
- Benefits of drones compared with other methods are not shown; the technical data are.
- No opening hours, e-mail or prices are published, so the pages ask visitors to phone first.
- 17 pictures over 500 KB have lighter copies in `public/images/`; the others are linked.
- The logo was traced from the published PNG.

## Open placeholders

- Opening hours and e-mail address (`/contact`).

## Questions for the firm

- What are the opening hours and the e-mail address?
- Which machines are in stock now, and are both promotions still running?
- Which combine makers apply: also John Deere?
- Which GPS makers apply: TeeJet, Raven, Müller?
- Which department do the numbers under "Pop Adrian" belong to?
- What are the rated and maximum engine speeds of the Arbos 4100 Q?
- How many people work in the firm now?
- For which machines is financing offered, and on what terms?

## For the next site

- Large catalogue: save the pages once, turn them into JSON by script with a hand-written table of clean labels, then compare every figure with the saved page by script. Expand `rowspan` and `colspan` first.
- Tables with a column per version read badly on phones from five versions up. Turn them round in the data: one row per version, stacked as a card.
- Fold the data of each machine in `<details>` and open it from the address (`src/components/OpenTarget.tsx`), so search results land on open data.
- A panel with 21 links keeps the original order if it fills column by column: `grid-auto-flow: column` with fixed rows.
- The share picture can be photographed from the site's own page, so it uses the site's fonts.
