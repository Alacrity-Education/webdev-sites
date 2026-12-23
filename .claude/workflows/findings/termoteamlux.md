# termoteamlux

Source: https://termoteamlux.ro/ (Romanian only), read on 23 December 2026. `robots.txt` closes `/images/` and `/diplome/`
(the logo and the certificate pictures): do not fetch or link files there. The photos are in `/uploads/` and `/rca/slideshow1/`, which are open. No terms page.

## Original menu and where each item went

Flat menu, six items, kept in the same order.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Produse | `/produse` |
| Servicii | `/servicii` |
| Portofoliu | `/portofoliu` |
| Certificari | `/certificari`, with a link to the official page for the certificates |
| Contact | `/contact` |

The three boxes above the original pages (products, services, works) are the lists and the works on the front page. The button in the bar is the phone number.

## Open placeholders

- Logo: the name is set as text. The favicon is a plain drawing of a hall frame.
- Descriptions, sizes and photos of products other than halls and street decorations (`/produse`).
- Types of cranes, area served, photos of repairs (`/servicii`).
- Year, area and tonnage of the works (`/portofoliu`).
- Number, issuer and validity of the certificates (`/certificari`).
- Opening hours (`/contact`).

## Choices to confirm with the company

- Street number: printed "nr. 5 3", with a request to phone before a visit. Question: what is the full number? The map link opens the street.
- Colours: steel grey and red, taken from the facades in the portfolio (Mall Deva, Autogara Deva, the Hațeg buildings), because the logo was not read.
- "Roben, Hațeg" and "ROBEN SRL, Depozit Hațeg" are two entries in the portfolio and stay two entries here.
- ISO 9001 is named without an edition year, with a request for the current certificate. Question: which certificate is in force?
- One photo of the Mall Deva frame is left out, because another firm's advertising banner fills it.
- `rca/slideshow1/4.jpg` is a larger copy of `uploads/6.jpg.jpg` (compared by pixels), so it stands for the Hațeg depot.

## For the next site

- When all photos are small (640 px), a drawing on the first screen looks better than an enlarged photo. `src/components/hall.ts` draws a steel hall from its parts, in metres; the parts light up when chosen.
- Full-page screenshots showed grey boxes for photos that had loaded: call `img.decode()` on each before capturing.
- A photo with a distracting edge can be hidden with `object-fit: cover` and a focal point, without a copy in git.
