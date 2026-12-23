# tehnicseb

Prototype for S.C. TEHNIC-SEB S.R.L., Lugoj. Source: http://tehnic-seb.ro/ (read 23 December 2026).

## Original menu and where it went

Flat, four items, kept in the same order with the same labels. "Servicii" is added after the first item, because the services are described on the original home page.

| Original | Here |
| --- | --- |
| Acasa | `/` (summary) and `/servicii` (every service) |
| Produse | `/produse`: boiler brands, spare parts, which work is done for which boilers |
| Contact | `/contact` |
| Link-uri | `/link-uri`: both links |

## Decisions

- Two claims are kept apart: installation, repair, parts and checks for five brands; checks for all wall-hung boilers. The table on `/produse` shows this. Other work on other brands says "Întrebați la telefon".
- The ISCIR authorisation is shown together with a request to ask for its number and validity.
- The name is set in type and the first screen is our own drawing (`src/components/HeatingDrawing.tsx`).
- The street link opens a map search, and its label says so.

## Placeholders on the pages

- Opening hours and area served (`/contact`).
- Number, scope and validity of the ISCIR authorisation (`/servicii`).
- Product list with prices (`/produse`).

## Questions for the firm

- Which opening hours apply, and are there visits outside them?
- In which localities do you work?
- Which ISCIR authorisation is in force, with number and date?
- Are the five brands still the ones you work with? Which others can be added?
- Do all phone numbers and the fax work today? Which one should customers call first?
- Are both addresses current?
- Do you have a logo, or photographs of your work and premises?
- Should the link to Tehnica Instalațiilor stay?

## Notes for the next site

- The slim tree came from the finished site of the same trade: about 20 source files, plain CSS, no type errors.
- Lines in an SVG with `overflow: visible` can run past both edges of the screen if the section has `overflow: hidden`. The drawing then fits any width without extra CSS.

## Share picture

`public/og.jpg` (1200 x 630) is a capture of the first screen, named in `src/utilities/siteMetadata.ts` for every page.
