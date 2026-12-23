# ecohorticultura

Redesign proposal for Eco Horticultura, Măgurele (Ilfov): landscaping contractor and plant nursery.
Source: https://eco-horticultura.ro/. Romanian, with an English front page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`; its history and figures are in the section `#despre` |
| Produse (group) | dropdown, plus the overview `/produse` |
| - Plante de exterior | `/produse/plante-de-exterior`: 56 photos with a filter, six more names as text |
| - Plante de interior | `/produse/plante-de-interior` |
| - Productie, Showroom | `/produse/productie-si-showroom`, section `#showroom` |
| - Pietre ornamentale, Pamant de flori, Accesorii, Gazon sintetic | sections of `/produse/pietre-gazon-accesorii` |
| - Locuri de joaca, Mobilier urban | the service pages |
| Servicii (group) | dropdown with the same 12 items in the same order, plus the overview `/servicii` |
| - Amplasare locuri de joaca | `/servicii/locuri-de-joaca` |
| - Alpinism utilitar | `/servicii/alpinism-utilitar` |
| - Amenajare parcuri, Amenajare spatii verzi, Intretinere spatii verzi | `/servicii/amenajare-spatii-verzi`, sections `#parcuri`, `#intretinere` |
| - Constructii, Lucrari complexe, Logistica | `/servicii/constructii-si-drumuri`, sections |
| - Instalare mobilier urban | `/servicii/mobilier-urban` |
| - Proiectare si consultanta | `/servicii/proiectare-si-consultanta` |
| - Sisteme de irigatii, Terenuri de sport | `/servicii/irigatii-si-terenuri-de-sport`, sections |
| Sfaturi utile | waits for articles from the firm |
| Portofoliu | `/portofoliu`, the whole list, grouped; road works are on the construction page |
| Contact | `/contact` |
| Search box | a filter on the plant pages |
| ro / en | "English" leads to `/en`: one page in English, with the menu labels |

## Questions for the firm

- Opening hours, company number and registration data?
- Addresses of the showrooms and of the nursery?
- Prices, stock and sizes of plants, types of flower soil?
- What does green-space maintenance include, and where? Details of irrigation systems?
- Makers and certificates of the playground equipment?
- Current figures (nursery area, staff, showrooms, parks) and current certificates?
- Advice articles, recent works and years of the reference works?

## Choices

- The figures for area, showrooms and staff belong to the "ECO" group, and the pages say so.
- The portfolio is presented as works done over the years, from 1998; visitors are asked to call about recent ones.
- Six plants are named without a photo.
- Romanian plant names and the four groups were added here. The firm should check them.
- The certifier SRAC is the "Romanian Society for Quality Assurance" in English.
- The logo lettering is redrawn with Gelasio outlines (same proportions as the original). The leaf edge under the first screen is our own drawing after the one in the logo.
- All photos are linked and never drawn wider than their own size, about 667 px.

## For the next site

- A gallery with one common list on every page can be split by the category number in its file names.
- Look at every catalogue photo at full size for a © mark before linking it.
- Two languages with one page in the second: a root layout per language and `global-not-found.tsx` work without further changes.
