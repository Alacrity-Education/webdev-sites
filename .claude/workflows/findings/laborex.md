# laborex

Private testing laboratory: office in Bucharest, Sector 1, laboratory in Săftica, Ilfov county. Official site: https://laborex.ro/, read on 23 December 2026.
Romanian at `/`, English at `/en`, 13 pages each. Plain CSS and typed JSON; the structure comes from `site/omnitestlaborator`.

## Original menu and where each item went

| Original | Romanian | English |
| --- | --- | --- |
| Home | `/` (logo) | `/en` |
| Despre noi / About us | `/despre-noi` | `/en/about-us` |
| Servicii / Services | Servicii: `/servicii` | `/en/services` |
| Analize fizico-chimice și microbiologice (side column, "Servicii") | Servicii: `/analize-fizico-chimice-microbiologice` | `/en/physical-chemical-microbiological-analysis` |
| Încercări de electro-securitate | Servicii: `/incercari-electrosecuritate` | `/en/electrical-safety-tests` |
| Încercări de compatibilitate electromagnetică | Servicii: `/compatibilitate-electromagnetica` | `/en/electromagnetic-compatibility` |
| Probe energetice și de zgomot | Servicii: `/probe-energetice-zgomot` | `/en/energy-and-noise-tests` |
| Preluare a documentelor în regim electronic ("Află mai multe despre") | Află mai multe: `/documente-in-regim-electronic` | `/en/electronic-documents` |
| Consultanță și amenajări de laborator | Află mai multe: `/consultanta-amenajari-laborator` | `/en/consulting-laboratory-fit-out` |
| Cercetare / Research | Află mai multe: `/cercetare` | `/en/research` |
| Login clienți / Clients login | Află mai multe: external link to the official site | same |
| Acreditări / Credentials | `/acreditari` | `/en/credentials` |
| Referințe / References | `/referinte` | `/en/references` |
| Contact | `/contact` | `/en/contact` |

## Sources and choices

- Contact: the picture on the contact page. Postcodes: authorisation no. 93 of 5 April 2021. Registration number: the drinking water certificate.
- Every official document is shown with its own dates; visitors are asked to request the certificates in force. The RENAR certificate may not be reproduced in part, so it is linked whole.
- Table on the front page: built only from the product lists of the service pages and of authorisation no. 93.
- Drinking water parameters: annex A of certificate no. 347 of 5 May 2015, with the date in the heading.
- Brands: the list on the Romanian references page, in both languages, in the past tense, with the usual spelling of each brand.
- Free transport in Bucharest, the discount scale and the 10% rate are shown with a request to confirm by phone.
- First screen: our own drawing of a semi-anechoic chamber with its 3 m measuring distance. Logo redrawn as SVG; its lattice returns as nodes and rods in the product table and the order steps.
- The published photos are about 185 px wide: linked, shown near their own size, captioned only by what they show.

## Questions for the firm

- Which accreditation certificate and annex are in force, and which tests do they cover?
- Which other authorisations are in force now?
- What are the opening hours, prices and turnaround times, and how can samples be handed in at the laboratory?
- Does free transport in Bucharest apply, and from what order size? Which discount scale applies?
- Is the electronic document service available, and at what rate?
- Which phone numbers, e-mail addresses and contact people should be shown?
- Which clients may be named today?
- Which health and safety standard does the consulting service cover?
- Can the firm send larger photographs of its laboratories and a privacy page?

## For the next site

- `src/blocks/Matrix.tsx`: a table of products against tests, drawn as a lattice with CSS gradients; on phones each product lists its tests by name.
- The hero can be the room itself: tiles are one small SVG repeated with `background-repeat: round`, so no tile is cut at any width.
