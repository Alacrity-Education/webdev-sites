# luxconcarpati

Redesign prototype for LUXCON CARPATI SRL, construction company, Domnești, Ilfov county. Source: https://luxconcarpati.ro/ (Romanian, 18 pages, read on 23 December 2026).

## Original menu and where each item went

| Original, top bar | Here |
| --- | --- |
| prima pagina | `/` (logo, footer) |
| despre firma | `/despre-firma` |
| servicii | `/servicii`, first in the dropdown "Servicii" |
| produse | "Produse" in the bar, leading to the section `/servicii#produse`, one section with links to three pages |
| portofoliu | `/portofoliu`, all 28 photos, grouped by what they show |
| baza materiala | `/baza-materiala` |
| contact | `/contact` |

The left column of the original (constructii civile, constructii industriale, constructii confectii metalice, consolidari, amenajari, instalatii, izolatii, pardoseli, lucrari mecanizate, inchirieri utilaje) is the dropdown "Servicii", in the same order, and the list beside every service page (`/servicii/...`). Proiectare, reached there only from the home page, is the last item.

## Open placeholders

- Opening hours (`/contact`).
- Place, year and scope of each work (`/portofoliu`).

## Questions for the company

- Which rental prices and conditions apply?
- Which founding year and registry number should be shown?
- Which equipment is in use, and which is for hire?

## Notes

- The floor plan is the only drawing used from the design page.
- Director and head of the design department are shown by name, as on the contact page, without their personal e-mail addresses.
- All photos are linked. The globe of the logo solves the first screen: the photo stands in the band where the logo has the name, so it never has to be wider than about 700 px. The clip path is in `src/components/Globe.tsx`, in fractions of the photo's box.
- The arc of the same band is the top edge of the footer. No other motif.
- Code started from the `arnold` branch. New blocks: `Cards`, `Lists`, `Specs`; `RenderPage` adds the list of services beside pages under `servicii/`.
- Use `:where()` for the "no double padding between white sections" rule, otherwise a nested layout cannot override it.
