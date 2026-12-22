# denisalex

DENISALEX SRL, funeral home in Timișoara. Official site: https://www.denisalex.ro/ (Romanian and English, both rebuilt here).
Read on 22 December 2026. robots.txt allows reading; no terms page or copyright notice.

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

## Placeholders for the company

- Prices of services, coffins, monuments; burial places available.
- Office hours; which office answers each landline.
- Tax number, registered office; standard and validity of the certificate.
- Amount of the burial aid.
- Whether the company still holds the concession of Cimitirul Stuparilor: its page dates from 24 February 2012.
- A photo of the refrigerated lid: the official page has only a Flash gallery, so the page has none.

## Sources

- Phones, addresses and e-mail: sidebar shown on every official page.
- Every page names its official page and the day that page was last changed (from the WordPress page list).
- Document lists date from 2011. They carry a note to confirm by phone.
- The Calea Șagului cemetery page is the newest (October 2024): the company no longer holds that concession.
- Wake rooms: the Romanian list names Stuparilor and Calea Șagului; the page of the Eroilor funeral home (2014) and the English list add the rooms there. All three places are shown.
- Calea Șagului funeral home: the English page also lists televisions, a mini bar, a DVD service and a smoking reception. The Romanian page, changed on the same day, does not; only what both list is shown. The English page alone says the refrigerated lid is free with a room.

## Useful for the next site

- Two languages with one catch-all route each: `src/app/(ro)/[[...slug]]` and `src/app/(en)/en/[[...slug]]`, text in `content/ro.tsx` and `content/en.tsx`, addresses in one table. A missing translation is a type error.
- `SiteMenu` hides its header button on phones. A second call button beside the logo stays visible at every width; below 350 px it needs to lose its icon.
- All photos are linked. The logo is redrawn as SVG in two versions, for white and for dark backgrounds.
