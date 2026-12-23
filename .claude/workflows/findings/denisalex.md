# denisalex

DENISALEX SRL, funeral home in Timișoara. Official site: https://www.denisalex.ro/ (Romanian and English, both rebuilt here).
Read on 22 December 2026. robots.txt allows reading.

## Original menu and where each item went

Addresses are the same as on the official site, in both languages (`content/routes.ts`).

| Original item | Here |
| --- | --- |
| Home | `/`, `/en` |
| Casa funerară: Calea Șagului, Cimitirul Eroilor, Săli priveghi | same group; the group's own page is an index of the three places |
| Interior Capelă (top level) | part of the chapels page, `#interior`, listed after "Capele", so that the bar keeps seven items |
| Cimitire: Eroilor, Stuparilor, Calea Șagului | same group |
| Articole: Despre Articolele, Accesorii, Aranjamente florale, Sicrie | same group; the group page and "Despre Articolele" have the same text, so they are one page |
| Monumente funerare | same |
| Servicii funerare: 7 pages | same group, same order |
| Contact | same |
| Politica de confidențialitate (outside the menu) | link to the official page, in the footer and on Contact |

## Questions for the company

- Prices of services, coffins, monuments; burial places available?
- Office hours; which office answers each landline?
- Tax number, registered office; standard and validity of the certificate?
- Amount of the burial aid?
- Does the company still hold the concession of Cimitirul Stuparilor?
- A photo of the refrigerated lid?

## Sources

- Phones, addresses and e-mail: sidebar shown on every official page.
- Every page names its official page.
- The document lists carry a note to confirm by phone.
- The company no longer holds the concession of the Calea Șagului cemetery.
- Wake rooms: all three places are shown (Stuparilor, Calea Șagului, Eroilor). Is that right?
- Calea Șagului funeral home: are there televisions, a mini bar, a DVD service and a smoking reception, and is the refrigerated lid free with a room? Only what both language pages list is shown.

## Useful for the next site

- Two languages with one catch-all route each: `src/app/(ro)/[[...slug]]` and `src/app/(en)/en/[[...slug]]`, text in `content/ro.tsx` and `content/en.tsx`, addresses in one table. A missing translation is a type error.
- `SiteMenu` hides its header button on phones. A second call button beside the logo stays visible at every width; below 350 px it needs to lose its icon.
- All photos are linked. The logo is redrawn as SVG in two versions, for white and for dark backgrounds.
