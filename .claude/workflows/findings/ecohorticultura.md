# ecohorticultura

Redesign proposal for Eco Horticultura, Măgurele (Ilfov): landscaping contractor and plant nursery.
Source: https://eco-horticultura.ro/, read on 22 and 23 December 2026. Romanian, with an English front page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`; its history and figures are in the section `#despre` |
| Produse (group, no page of its own) | dropdown, plus the overview `/produse` |
| - Plante de exterior | `/produse/plante-de-exterior`: 56 photos with a filter, six more names as text |
| - Plante de interior | `/produse/plante-de-interior` |
| - Productie, Showroom | `/produse/productie-si-showroom`, section `#showroom` |
| - Pietre ornamentale, Pamant de flori, Accesorii, Gazon sintetic | sections of `/produse/pietre-gazon-accesorii` |
| - Locuri de joaca, Mobilier urban | the service pages: the text is the same in both places |
| Servicii (group) | dropdown with the same 12 items in the same order, plus the overview `/servicii` |
| - Amplasare locuri de joaca | `/servicii/locuri-de-joaca` |
| - Alpinism utilitar | `/servicii/alpinism-utilitar` |
| - Amenajare parcuri, Amenajare spatii verzi, Intretinere spatii verzi | `/servicii/amenajare-spatii-verzi`, sections `#parcuri`, `#intretinere` |
| - Constructii, Lucrari complexe, Logistica | `/servicii/constructii-si-drumuri`, sections |
| - Instalare mobilier urban | `/servicii/mobilier-urban` |
| - Proiectare si consultanta | `/servicii/proiectare-si-consultanta` |
| - Sisteme de irigatii, Terenuri de sport | `/servicii/irigatii-si-terenuri-de-sport`, sections |
| Sfaturi utile | left out until the firm supplies articles |
| Portofoliu | `/portofoliu`, the whole list, grouped; road works are on the construction page |
| Contact | `/contact` |
| Search box | a filter on the plant pages |
| ro / en | "English" leads to `/en`: only the front page and the menu labels exist in English |

## To be supplied by the firm

- opening hours, company number and registration data
- addresses of the showrooms and of the nursery; the only published address is Str. Atomiștilor 127-135
- prices, stock and sizes of plants, types of flower soil
- what green-space maintenance includes and where; details of irrigation systems
- makers and certificates of the playground equipment
- date of the figures (nursery area, staff, showrooms, parks) and of the ISO 9001:2000, OHSAS and environmental certifications
- advice articles, years of the reference works

## Choices

- The figures for area, showrooms and staff belong to the "ECO" group, and the pages say so. No year is published, and the pages say that too.
- The front page counts "about 1,500 gardens", the portfolio "over 1,500 private gardens and terraces". Each page keeps its own wording.
- The firm's superlatives about its market position are left out.
- Six plant photos carry another photographer's mark: those plants are named without a photo.
- Romanian plant names and the four groups were added here, and the page says so. The firm should check them.
- Nursery and showroom photos are not captioned with a place, because the source gives none.
- The logo lettering is redrawn with Gelasio outlines (same proportions as the original). The leaf edge under the first screen is our own drawing after the one in the logo.
- All photos are linked, at their original size of about 667 px: no first screen is wider than that.

## For the next site

- A gallery with one common list on every page can be split by the category number in its file names.
- Look at every catalogue photo at full size for a © mark before linking it.
- Two languages with one page in the second: a root layout per language and `global-not-found.tsx` work without further changes.
