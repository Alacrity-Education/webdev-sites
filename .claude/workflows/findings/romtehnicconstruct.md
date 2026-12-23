# romtehnicconstruct

Source: https://romtehnicconstruct.ro/ (Romanian only), read on 22 December 2026. No `robots.txt`.
Three pages: `index.html`, `servicii.html`, `contact.html`.

## Original menu and where each item went

A flat menu of five items, so this site has no dropdowns either. Same order and labels.

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Servicii | `/servicii`, with a link to each section |
| Proiecte | `/proiecte`: kinds of projects and the three photos, with a placeholder for the list of works |
| Despre noi | `/despre-noi`, from the welcome text and the quality text of the original front page |
| Contactați-ne | `/contact`; the contact form stays on the official page, linked from here |
| Politica de confidențialitate (footer) | placeholder on `/contact` |

## Open placeholders

- Works carried out: name, place, year, photos (`/proiecte`).
- ISO standards, issuer and validity of the certificates (`/despre-noi`).
- Tax code, trade register number, management, number of employees (`/despre-noi`).
- Opening hours, privacy policy (`/contact`).

## Choices

- The landline 0261 855 335 is the number on every page; both mobile numbers are on `/contact`.
- The three photos on `/proiecte` stand under "Imagini ilustrative".
- Logo redrawn as SVG: the tower from its corner points, the name in Cormorant SC (OFL), whose letters fit the original. The first screen shows the same tower, large.

## For the next site

- The drawing in the logo can fill the first screen. A small script with a projective mapping (a homography from the unit square to each wall) places the windows in perspective.
- Before tracing a small logo, compare its lettering with open fonts at the same width. If one fits, its outlines are cleaner than a trace.
- When the published photos are 130 to 240 px wide, use 128 px squares beside the text, and the whole photo at its own size on inner pages.
- A photo shown at its own size needs a `max-width` in pixels as well: with `width: auto`, a photo that fails to load grew to the full column and covered the text above it. `PHOTOS=off` showed it on an inner page, not on the home page.

## Questions for the company

- Which works may be shown, with name, place, year and photos? Is the complex with offices and shopping galleries one of them?
- Which opening hours should be shown?
