# valtryp (VALTRYP SRL, Oradea)

Source: https://valtryp.ro/, read on 23 December 2026. robots.txt answers 404; the footer has an
"all rights reserved" line. Romanian and English, every page in both.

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
| Facebook icon in the footer | not linked: the company confirms the address |

## Sources and decisions

- Address: Str. Constantin Tănase 22/A, from the contact page, is in the footer. Str. Anghel I. Saligny 12, the seat named in the
  announcement of 30 September 2021, is on the contact page too, with a request to phone before a visit.
- PNRR project: the period comes from the completion release (24.04.2025 to 17.03.2026). The first release is mentioned as well.
- Awards: names, years and places are taken from the photographed diplomas.
- Certificates: ISO 9001 and ISO/TS 16949 from the Certifications page, with their period, 2011 to 2 August 2014, in the heading.
- The English text follows the Romanian pages, upholstery included.

## Placeholders for the company

- Certificates in force.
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

- Which address is the seat, and where should visitors and deliveries go: Str. Constantin Tănase nr. 22/A or Str. Anghel I. Saligny nr. 12?
- Which certificates are in force: number, issuer, validity?
- Which figures should the Resources page give, with the new hall included?
- Which address does the company's Facebook page have?
