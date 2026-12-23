# hdcdental (HDC Dental, București)

Source: https://hdcdental.ro/. Romanian only. Pages and components started from `site/medelite`.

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

## Choices

- Prices are the published list; every page that shows one asks visitors to phone first. A row with two values is two rows here.
- "de la" stands before the two implant prices everywhere.
- Children's consultation: "gratuită", in the list that asks visitors to phone first.
- Address: Str. Buciumașilor nr. 4-6, at the corner of Bd. Constantin Brâncoveanu.
- No booking form: the practice takes appointments by phone and e-mail.

## Questions for the practice

- Logo, brand colours and photos of the practice? The name is set in text and the purple is a proposal.
- Presentation of the doctors?
- Is the children's consultation free of charge? Are the prices and the hours up to date?

## For the next site

- `src/components/Tooth.tsx`: six drawings whose gum line meets at both sides, so they form one row of links on the first screen (three in a row on phones) and serve again as section pictures.
- `src/blocks/Prices.tsx`: the home and implant pages look their prices up in `prices.json` by name; a wrong name stops the build, so pages cannot disagree.
- `src/components/PriceFinder.tsx`: search in a long price list, without diacritics, singular or plural, group names included.
- The call button sits outside `SiteMenu`, so it stays in the bar on phones. With six short items and that button the full bar fits from 1024 px.
