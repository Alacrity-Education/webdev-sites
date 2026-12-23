# godectoprotect

Source: http://godectoprotect.ro/ (Romanian only), read on 23 December 2026. The home page, the services page and the certificates page ask visitors to confirm by phone.

## Original menu and where each item went

One page with five sections behind a flat menu. Labels and order kept. No dropdowns, because the original has no groups.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi (heading "Atuuri") | `/despre-noi`; the part on training and testing clients' staff is on `/servicii` |
| Servicii | `/servicii`, with sections `#paza`, `#scolarizare`, `#testari`, `#detectivi`, linked from the footer |
| Certificari | `/certificari` |
| Contact | `/contact` |

## Questions for the company

- Which operating licence, area served and clients should the site name? Can the company send photos of the team?
- How should guarding, monitoring, intervention and anti-intrusion systems be described? How long are the courses?
- Which certificates and licences are in force?
- Which opening hours, dispatch phone, tax code, trade register number and privacy information apply?
- Which address should the site show?
- Does the company offer transport of valuables and bodyguards?
- Who coaches the managers?

## Choices to confirm with the company

- Address used: Str. Cotu Mic nr. 24, 305500 Lugoj.
- "Office" is translated as "Birou".
- The three certificates (ISO 9001:2008, ISO 14001:2004, OHSAS 18001:2007) are shown with the validity date printed on them. The certification mark above them is not used.
- Transport of valuables and bodyguards stand only on `/certificari`, as the scope of the certificates.
- The two ListaFirme diplomas are shown with category, county, field and year.
- Not used: the statement "among the first companies in Romania" about anti-theft training, and the photo of the home page.
- The OpenStreetMap link on `/contact` opens a street search. That address refuses robots, so it was not requested: open it once by hand.

## Pictures

- The eagle and the lettering are redrawn from the company's logo and page background (`public/logo.svg`, `public/vultur-scena.svg`).
- Certificates and diplomas are converted copies, never shown wider than their own size.

## For the next site

- A large flat background picture of the original site can be the first screen: trace each colour separately with `potrace`, and give the lower layer a thin stroke of its own colour so that no gap shows between the layers.
- The text sits between the wings from 1088 px up. There the text position, the drawing and the height all use `vw`, so they keep together at every width.
- With `<use href="file.svg#id">`, use a `<g>` and set the `viewBox` on the outer `<svg>`. A `<symbol>` with its own `viewBox` was drawn out of place, and `fill` on the root of the file does not reach the drawing.

## Final check

- `public/_redirects` is deleted: the publisher does not accept redirect rules. Old addresses are not forwarded.
