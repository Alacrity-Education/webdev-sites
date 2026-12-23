# luxconcarpati

Redesign prototype for LUXCON CARPATI SRL, construction company, Domnești, Ilfov county. Source: https://luxconcarpati.ro/ (Romanian, 18 pages, read on 23 December 2026).

## Original menu and where each item went

| Original, top bar | Here |
| --- | --- |
| prima pagina | `/` (logo, footer) |
| despre firma | `/despre-firma` |
| servicii | `/servicii`, first in the dropdown "Servicii" |
| produse | "Produse" in the bar, leading to the section `/servicii#produse`: the original page repeats one paragraph under "case", "proiectare" and "constructii industriale", so it is one section with links to those three pages |
| portofoliu | `/portofoliu`, all 28 photos, grouped by what they show |
| baza materiala | `/baza-materiala` |
| contact | `/contact` |

The left column of the original (constructii civile, constructii industriale, constructii confectii metalice, consolidari, amenajari, instalatii, izolatii, pardoseli, lucrari mecanizate, inchirieri utilaje) is the dropdown "Servicii", in the same order, and the list beside every service page (`/servicii/...`). Proiectare, reached there only from the home page, is the last item.

## Open placeholders

- Opening hours (`/contact`).
- Place, year and scope of each work (`/portofoliu`).

## Questions for the firm

- Rental prices and conditions; the page asks visitors to phone.
- Founding year 1991 (home page) and registry number J23/2020/2004: both are shown as published.
- The equipment list (Baza materială) and the rental list differ, for example two compressor models. They stay on separate pages. Neither has a date.
- A phone number painted on a truck in one photo differs from the contact page. The contact page wins and the photo is not used.

## Notes

- Left out: a sentence on the finishing page that names another company; the generic drawings and renders on the design page, except the floor plan; photos where a product brand is the largest thing in view or a foreign number plate is readable.
- Director and head of the design department are shown by name, as on the contact page, without their personal e-mail addresses.
- All photos are 640x480 and linked. The globe of the logo solves the first screen: the photo stands in the band where the logo has the name, so it never has to be wider than about 700 px. The clip path is in `src/components/Globe.tsx`, in fractions of the photo's box.
- The arc of the same band is the top edge of the footer. No other motif.
- Some photos carry a camera date (2010, 2011). On the home page only photos without one are used.
- Code started from the `arnold` branch. New blocks: `Cards`, `Lists`, `Specs`; `RenderPage` adds the list of services beside pages under `servicii/`.
- Use `:where()` for the "no double padding between white sections" rule, otherwise a nested layout cannot override it.
