# ruadyservice

Redesign prototype for Ruady Service, Bucharest: cleaning, installations, interior work, transport. Source: https://ruady-service.ro/
(8 pages in Romanian, the same 8 in English, read on 23 December 2026).

## Original menu and where each item went

The menu at the bottom of every page is flat; the header groups the four services as pictures. That group is the dropdown "Servicii" here,
in the order of the bottom menu.

| Original | Here | English |
| --- | --- | --- |
| home | `/` | `/en` |
| despre noi | `/despre-noi` | `/en/about-us` |
| portofoliu | `/portofoliu` | `/en/portfolio` |
| servicii curierat / transporturi | Servicii: `/curierat-transporturi` | `/en/transport` |
| instalatii | Servicii: `/instalatii` | `/en/plumbing-and-heating` |
| servicii curatenie | Servicii: `/servicii-curatenie` | `/en/cleaning` |
| amenajari | Servicii: `/amenajari` | `/en/interiors` |
| contact | `/contact`, with a link to the firm's own form | `/en/contact` |
| banner on the home page (Instalator București) | external link on `/instalatii` | same on the English page |

## Open placeholders

- Full company name, tax code, Trade Register number; team size and photo.
- Opening hours, also at weekends and on holidays.
- Prices for cleaning, installations and transport; the area served for cleaning.
- Authorisations for work on gas installations.
- Vehicle types and capacity.
- Place, year and description of the portfolio photos; photos of installations and cleaning.

## Notes

- The pages have no dates. The site shows no prices or hours; the address comes with a request to phone first.
- The English texts here are translated from the Romanian ones, because the two versions differ in places (plasterboard, tiles, the home page).
- "Meșterul casei tale" is the firm's own slogan, from the banner of its inner pages.
- Left out: the promise of lower costs over time, "advantageous price", "European standards", the guarantee of quality, and the
  rule about forced-draught boilers in blocks of flats (undated technical rule).
- No pest control: the firm does not list it.
- Instalator București is a separate website. Nothing on it is presented here as a statement of Ruady Service.
- The logo is the firm's own lettering: outlines taken from its header file, in `public/logo.svg`, used with `<use href>`.
- Photos: the three portfolio pictures, linked. They are 360 × 480 px, so frames are never wider than 360 px. The small stock pictures are not used.
- Motif: a niche in a white wall, from the built-in shelves in the portfolio. One drawing for each service, made for this site.
- Code started from the `farlilcom` branch. New: two languages with one root layout each and `global-not-found.tsx`, the address
  table in `src/i18n.ts`, the blocks `Rows` and `Works`.
- `menu-test.mjs` passed while the header was 20 px too wide at 320 px and 16 px at 1024 px. Compare `scrollWidth` and `clientWidth` of the header row too.
- A photo used on several pages needs an alt text that stands alone, not "the same niches".
- An official address with a hyphen breaks after it in the footer: `white-space: nowrap` on the link.

## Questions for the company

- Which authorisations for gas work are in force, with number and validity?
- Do the attestations shown on instalator-bucuresti.ro belong to Ruady Service?
