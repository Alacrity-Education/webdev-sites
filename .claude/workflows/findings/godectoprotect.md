# godectoprotect

Source: http://godectoprotect.ro/ (Romanian only), read on 23 December 2026. No `robots.txt` (404), no terms page, no copyright notice. The content dates from about 2011, so the home page, the services page and the certificates page ask visitors to confirm by phone.

## Original menu and where each item went

One page with five sections behind a flat menu. Labels and order kept, diacritics added. No dropdowns, because the original has no groups.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi (heading "Atuuri") | `/despre-noi`; the part on training and testing clients' staff is on `/servicii` |
| Servicii | `/servicii`, with sections `#paza`, `#scolarizare`, `#testari`, `#detectivi`, linked from the footer |
| Certificari | `/certificari` |
| Contact | `/contact` |

## Open placeholders

- Operating licence, area served, clients, photos of the team (`/despre-noi`).
- Description of guarding, monitoring, intervention and anti-intrusion systems, which the original only names; area served; length of the courses (`/servicii`).
- Current certificates and licences (`/certificari`).
- Opening hours, dispatch phone, tax code, trade register number, privacy information (`/contact`).

## Choices to confirm with the company

- Address: the contact card says Str. Cotu Mic nr. 24, 305500 Lugoj (used here). The 2011 certificates show another address of the company, nr. 162, Târgoviște, Belinț, Timiș.
- "Office" is translated as "Birou".
- The three certificates (ISO 9001:2008, ISO 14001:2004, OHSAS 18001:2007) were valid until 24 April 2014 and are shown with that date. The certification mark above them is left out.
- The scope printed on the certificates includes transport of valuables and bodyguards. The services page of the original does not, so these stand only on `/certificari`, as the scope of the certificates.
- The two ListaFirme diplomas are shown with their full limits: small enterprises, Timiș county, field 80, year 2010.
- Kept, to be confirmed: coaching of managers by former SRI and SPP colonels.
- Left out: "among the first companies in Romania" to offer anti-theft training (no date, no source), and the photo of the home page, which shows a public building without saying which.
- The OpenStreetMap link on `/contact` opens a street search. That address refuses robots, so it was not requested: open it once by hand.

## Pictures

- The eagle and the lettering are redrawn from the company's logo and page background (`public/logo.svg`, `public/vultur-scena.svg`).
- Certificates and diplomas are converted copies, never shown wider than their own size.

## For the next site

- A large flat background picture of the old site can be the first screen: trace each colour separately with `potrace`, and give the lower layer a thin stroke of its own colour so that no gap shows between the layers.
- The text sits between the wings from 1088 px up. There the text position, the drawing and the height all use `vw`, so they keep together at every width.
- With `<use href="file.svg#id">`, use a `<g>` and set the `viewBox` on the outer `<svg>`. A `<symbol>` with its own `viewBox` was drawn out of place, and `fill` on the root of the file does not reach the drawing.

## Final check

- `public/_redirects` is deleted: the publisher does not accept redirect rules. Old addresses are not forwarded.
