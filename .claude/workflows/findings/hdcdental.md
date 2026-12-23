# hdcdental (HDC Dental, București)

Source: https://hdcdental.ro/, read on 23 December 2026. Romanian only. Pages and components started from `site/medelite`.

## Original menu and where each item went

| Original (flat, no groups) | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Servicii, and the four service pages linked from the home page | `/servicii`, one section for each of the six services |
| Preturi | `/preturi` |
| Implant | `/implant` |
| Contact | `/contact` |
| Footer: Politica Cookies, Politica de Confidentialitate | links to the official pages, in the footer |
| Footer: ANPC (SAL), Facebook | links in the footer |

The footer's link to the European ODR platform is left out: that platform is closed.

## Content decisions

- Prices are the published list, without a date there: every page that shows one asks visitors to phone first.
  Rows with two values ("Megagen / Straumann 600/850") are two rows here. Obvious typing errors are corrected and diacritics added.
- "de la" stands before the two implant prices everywhere, as on the official implant page; the official full list gives the same amounts without it.
- Children's consultation is "00,00 RON" in the official list: shown as "0 RON" in the full list only.
- Address: the official contact page names the corner of Bd. Constantin Brâncoveanu, the company details name Str. Buciumașilor nr. 4-6. Both are shown together.
  The official home page announces the "new location" there, without a date.
- Hours come from the home page only, without a date; weekends are not mentioned.
- Left out: the percentage given for sealing, and sentences about low prices and saving money.
- No booking form: the practice takes appointments by phone and e-mail.

## Placeholders

- Logo, brand colours and photos of the practice: `robots.txt` keeps `/media/`, `/images/` and `/templates/` from robots, so nothing is linked or copied from there.
  The name is set in text and the purple is a proposal.
- Presentation of the doctors: only Dr. Huidan Daniela is named.

## For the next site

- `src/components/Tooth.tsx`: six drawings whose gum line meets at both sides, so they form one row of links on the first screen (three in a row on phones) and serve again as section pictures.
- `src/blocks/Prices.tsx`: the home and implant pages look their prices up in `prices.json` by name; a wrong name stops the build, so pages cannot disagree.
- `src/components/PriceFinder.tsx`: search in a long price list, without diacritics, singular or plural, group names included.
- The call button sits outside `SiteMenu`, so it stays in the bar on phones. With six short items and that button the full bar fits from 1024 px.
