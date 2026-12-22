# salisspa: Salis Spa Hotel, Turda

Source: https://salisspahotel.ro/ (Romanian and English), read on 22 December 2026. robots.txt closes nothing. No terms page.

## Original menu and where each item went

Same order and groups. Every page has an English twin under `/en`, because the original has English pages.
They translate the newest Romanian facts, not the older English text.

| Original | Here |
| --- | --- |
| Home | `/` |
| Servicii: Restaurant, Spa, Sala de conferinta, Masaj | `/restaurant`, `/spa`, `/sala-de-conferinte`, `/masaj` |
| Cazare: Cazare Salis Spa, Camere | `/cazare`, `/camere` ("Camere și tarife") |
| Oferte | `/oferte`: direct booking and New Year's Eve |
| Obiective turistice Turda: Imprejurimi, Salina Turda, Băi Turda | `/imprejurimi`, `/salina-turda`, `/bai-turda` |
| Turda (eighth top item) | `/turda`, now in the group Obiective turistice Turda |
| Galerie | `/galerie`, by subject |
| Contact | `/contact` |
| Top bar: two privacy pages, social links | Footer, linked to the official pages |
| Top bar: flags | EN / RO in the bar, to the same page |

Pages outside the menu (events of 2019, newsletter) are left out.

## Choices between official pages

- Rooms: 33 (home page, November 2026). The accommodation pages of September 2026 say 24. Both are on `/cazare`.
- Spa access: an extra on the accommodation pages (September 2026); the home page (November 2026) lists it among standard
  services without saying it is free. Both are on `/spa`, `/cazare` and `/camere`, with a request to ask.
  The English page of 2023 (`en/rooms/`) says all rates include it; `/en/rooms` says so with its year.
- TikTok: the official link is broken (`href="@salisspahotel"`), so it is left out until the hotel confirms the address.
- Children free up to 3 (2026 pages), not 12 (older pages).
- Interconnected rooms: named on the home page, without a rate or capacity. `/camere` says so.
- Conference room: 40-70 seats (home page) and 40 (its own page). Both are shown.
- Restaurant: 100 seats; events up to 140 people. Both are shown.
- Economy double "up to 5 people" is copied as published and marked "to be confirmed".
- The length of the pool is left out: the two languages do not describe it the same way.
- Name: "Salis Spa Hotel", as on the home page and the 2026 posters.
- Company: the personal data page names S.C. ARDEAL TRUST S.R.L. The site shows a placeholder until the hotel confirms who runs it.

## Offers

- "10% reducere la prețul de recepție" is quoted as published. No period or other conditions are given, and it is not said
  whether the listed rates are the reception price, so no reduced price is calculated.
- New Year's Eve: the details give way to "s-a încheiat" from 1 January 2027, Romanian time (`Until.tsx`).

## Open placeholders

Arrival and departure times; breakfast hours; payment and cancellation; pets; conditions of the discount; start time,
accommodation and payment for New Year's Eve; spa hours, age limit for children and what pool access covers; menu with
prices; company details; hours and prices of the salt lakes' bathing area; holiday hours.

## Useful for the next site

- Pool and massage prices exist only on a poster and a leaflet, so they are typed from the pictures and carry the date of the page.
- Facts for both languages were written once and exported to two files per page, so figures cannot differ. The build stops if a page has no twin.
- WordPress keeps 600, 768, 1200, 1536 and 2048 px copies: `variants` in `content/media/` links them, nothing is copied to git.
- `Prices` (Text.tsx) stacks on phones: a name, then one or two prices, each with its own label.
- Overpass was at capacity, so there is no drawn map. The map link uses the place id from the hotel's own embedded map.
