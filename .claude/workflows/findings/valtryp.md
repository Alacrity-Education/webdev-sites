# valtryp (VALTRYP SRL, Oradea)

Source: https://valtryp.ro/, read on 23 December 2026. No robots.txt (404), no terms page, only an
"all rights reserved" line in the footer. Romanian, with a real English version of every page.

## Original menu and where each item went

The original menu is flat, without groups, so this one is flat too, in the same order.

| Original (RO / EN) | Here |
| --- | --- |
| Acasa / Home | `/`, `/en` |
| Despre / About | `/despre`, `/en/about` |
| Certificari / Certifications | `/certificari`, `/en/certifications` |
| Resurse / Resources | `/resurse`, `/en/resources` |
| Produse / Products | `/produse`, `/en/products` |
| Realizari / Achievments | `/realizari`, `/en/achievements` (EU projects first, then awards) |
| Contact | `/contact`, `/en/contact`, the highlighted button |
| Facebook icon in the footer | not linked: the address was not opened, to be confirmed by the company |

## Where official pages differ, and what is used here

- Address: Str. Constantin Tănase 22/A on Contact, About and the 2011 certificates; Str. Anghel I. Saligny 12 as the
  seat in the announcement of 30 September 2021. The first is in the footer with a link to
  the second; both are on the contact page.
- PNRR project: 25.04.2025 to 24.11.2025 in the first release, 24.04.2025 to 17.03.2026 in the completion release.
  The newer one is used, the first is mentioned.
- Awards: the page text names CNIPMMR 2007 and 2008 and Chamber of Commerce 2008 and 2009; the photographed diplomas are
  CNIPMMR 2007 and Chamber of Commerce 2008, 2009 and 2010. Places are taken from the diplomas; the place on the
  CNIPMMR diploma is not legible and is not given.
- Home and the English About page name only ISO 9001; the Certifications page also has ISO/TS 16949. Both certificates ran
  to 2 August 2014, and the page gives that date.
- The English pages do not mention upholstery. The English text here follows the Romanian pages.

## Placeholders for the company

- Certificates in force (ISO 14001:2015 and IATF 16949:2016 are named in the 2021 announcement, not published).
- Which address is the seat today, and where visits and deliveries go.
- Customers or brands, number of employees, monthly capacity.
- Product names, car models, leather and thread types, colours, minimum quantity; photos of gaiters and upholstery.
- Address, area and photos of the production hall announced in 2021.

## For the next site

- Two languages with one tree of components: `src/app/(ro)` and `src/app/(en)/en`, both drawn by `src/components/Document.tsx`,
  which `global-not-found.tsx` uses too. Each page file has `lang` and `pair`; the switch and `hreflang` come from `pair`.
- Photo files hold `alt`/`altEn` and `caption`/`captionEn`; `getPages` picks the language, so blocks need no change.
- `Gallery` + `PhotoGrid`: grid with a full-size viewer. `whole: true` on a photo shows it uncut.
- `Space`: squares whose area is in proportion to the figures. `Documents`: certificate or announcement as image plus text.
- Logo redrawn from a 241 px copy with Liberation Serif Bold outlines fitted to the letters (fontTools), sharper than a trace.
- Product photos on pure white stand on a white page without a frame: a cheap, clean first screen.
- The phone menu's side padding should equal the page's (`var(--gutter)`), or its links sit left of the logo on tablets.
- Links: mfe.gov.ro answers 403 to command-line requests and inforegio.ro could not be verified, so the first is linked
  as printed in the release and the second is plain text. Open both in a browser before a presentation.

## Questions for the company

- Which address is the seat today: Str. Constantin Tănase nr. 22/A or Str. Anghel I. Saligny nr. 12 (2021)?
- Which certificates are in force? Those shown ended on 2 August 2014; the project of 2021 names ISO 14001:2015 and IATF 16949:2016.
- Do the figures on the Resources page still apply after the new hall?
