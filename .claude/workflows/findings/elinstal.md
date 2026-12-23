# elinstal

ELINSTAL SRL, Călărași: installer and dealer for heating and sanitary equipment. Romanian only.
Sources: the pages of https://elinstal.ro/ (home, six service pages, eleven product pages, Certificari, Contact).

## Menu: where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Servicii, six pages | `/servicii`, one section each, in the same order: `#montare`, `#punere-in-functiune`, `#service`, `#verificari`, `#consultanta`, `#ofertare` |
| Produse: Centrale termice pe gaz, Centrale termice cu condensare, Cazane combustibil solid, Panouri solare, Solutii integrate, Pompe de caldura, Incalzire prin pardoseala, Accesorii Centrale termice | one page each under `/produse/` |
| Produse: Tevi si Fitinguri, Radiatoare, Automatizari | sections of `/produse`, on request by phone |
| Certificari | `/certificari` |
| Contact | `/contact` |
| Utile | not carried over; see the questions |

Both groups keep their dropdown, with "Toate serviciile" and "Toate produsele" first.

## Decisions

- Colours and motif come from the logo: red, black, and the arc over the name, used as a roof in the home drawing and over the page titles. Font: Archivo, with its width axis.
- The logo is redrawn as `public/logo.svg` (name traced, arc drawn as two circles). Product pictures are linked from elinstal.ro and never shown larger than the file.
- Phones and e-mail stand on every page. Prices, stock and dates are left to a phone call.
- The ISCIR authorisations on the Certificari page are pictures: issued 10 June 2009, valid until 9 June 2011. The pages give these dates and ask visitors to request the one in force.
- The home drawing is `src/components/House.tsx`. From 1200 px its labels lie on the drawing; on tablets they are a list in the empty half of the house, on phones a list under the drawing, which then shows only its right half.
- The contact page links to a street search on OpenStreetMap, labelled as a street, not as the exact number.

## Open placeholders

- `/certificari`: number and validity of the ISCIR authorisation in force today.
- `/contact`: opening hours.

## Questions for the company

- Which ISCIR authorisations apply now, with number and validity?
- Do you carry out the periodic technical check today?
- What are the opening hours?
- Which brands and models are sold now, and which should have prices?
- Does free commissioning apply to all equipment you supply?
- Which phone number should customers call for service, and which for offers?
- What would you like to publish under "Utile"?
- Do you have photos of your own installations, team or showroom?

## For the next site

- Open certificates published as pictures: they carry the number and the validity.
- Overpass and Nominatim exclude automated queries in `robots.txt`: get map data another way, or link to the map.
- A drawing with labels: put the labels in HTML over the SVG, so they stay readable and become a list on phones.
