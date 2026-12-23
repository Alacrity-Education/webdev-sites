# khasmgroup

Khasm Group (SC KHASM GROUP SRL), București: wastewater treatment plants, septic tanks, separators, tanks and service.
Source: https://khasmgroup.ro/ and its technical documentation (PDF, 2008), read on 23 December 2026. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Servicii > Service, monitorizare și întreținere | `/servicii/service-monitorizare-si-intretinere` |
| Servicii > Reparații echipamente | `/servicii/service-monitorizare-si-intretinere#reparatii`, with a placeholder |
| Servicii > Consultanță tehnică apă uzată | `/servicii/consultanta-tehnica-apa-uzata` |
| Servicii > Analize fizico-chimice | `/servicii/analize-fizico-chimice` |
| Servicii > Autorizații de mediu | `/servicii/autorizatii-de-mediu` |
| Produse > Stații de epurare | `/produse/statii-de-epurare`, with the pages `comunitati-mici`, `comunitati-mari` and `sbr` under it |
| Produse > Fose septice | `/produse/fose-septice` |
| Produse > Separatoare de hidrocarburi și grăsimi | `/produse/separatoare-de-hidrocarburi-si-grasimi` |
| Produse > Rezervoare | `/produse/rezervoare` |
| Epurarea apei > Despre epurare | `/epurarea-apei/despre-epurare` |
| Epurarea apei > Norme legislative | `/epurarea-apei/norme-legislative` |
| Epurarea apei > Alegerea unei stații de epurare | `/epurarea-apei/alegerea-unei-statii-de-epurare` |
| Contact | `/contact`; the contact form is a link to the company's own page |

## Decisions

- First screen: a section through a treatment plant, drawn in CSS from the company's own three steps. Used water is orange and clean water teal, the two colours of the logo. The same colours number the steps on the page for small communities.
- Home page order: what water you have and what fits it, service, tanks, about the company, what to prepare for an offer.
- The logo is redrawn as SVG: the star from its geometry, the letters from an open typeface fitted to the original.
- Photos are linked from the company's website. One is a resized copy (`public/images/1-rezervor-ksm-6.webp`), made for faster loading on phones. No picture is shown at more than 1.25 times its size.
- The table of station types and the discharge limits carry their year in the heading and a request to confirm.
- The map link opens the point that the company marks on its own map.

## Placeholders and questions for the company

- What are the opening hours?
- What are the company registration number (CUI) and the trade register number?
- Which equipment is repaired, and on what terms?
- Which separator sizes are available, in litres per second?
- Are the station types from the 2008 documentation still the current ones?
- Which warranty applies now?
- Which area is served for installation and service?
- Are there photos of recent works that may be shown?

## For the next site

- `src/components/WaterPath.tsx`: basins side by side from 1024 px, one under the other below that, with real text instead of text in a picture.
- `src/blocks/Table.tsx`: a table that stacks on phones and can be folded behind one line.
- `src/blocks/Offer.tsx`: telephone band with a list of what to have at hand.
- A grid item with fixed side padding needs `min-width: 0`: the second basin grew over the third at 1024 px while the page itself did not overflow.
