# salisspa: Salis Spa Hotel, Turda

Source: https://salisspahotel.ro/ (Romanian and English), read on 22 December 2026. robots.txt closes nothing.

## Original menu and where each item went

Same order and groups. Every page has an English twin under `/en`, because the original has English pages.
They translate the Romanian facts.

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

Pages outside the menu (events, newsletter) are not carried over.

## Sources used

- Children free up to 3 (2026 pages).
- Restaurant: 100 seats; events up to 140 people. Both are shown.
- Name: "Salis Spa Hotel", as on the home page and the 2026 posters.
- TikTok is not linked.
- "10% reducere la prețul de recepție" is quoted as published, and no reduced price is calculated.
- New Year's Eve: the details give way to "s-a încheiat" from 1 January 2027, Romanian time (`Until.tsx`).

## Questions for the hotel

- How many rooms does the hotel have? `/cazare` shows 33 (home page) and 24 (accommodation pages).
- Is spa access included in the room rate? `/spa`, `/cazare` and `/camere` ask guests to check.
- What is the TikTok address?
- What are the rate and capacity of the interconnected rooms?
- How many seats does the conference room have?
- How many people does the Economy double take? "Up to 5 people" is shown, marked "to be confirmed".
- How long is the pool?
- Which company runs the hotel? The personal data page names S.C. ARDEAL TRUST S.R.L.
- For which period and on which conditions does the 10% discount apply, and to which rates?
- What are the arrival and departure times, breakfast hours, payment and cancellation terms, and the rule for pets?
- New Year's Eve: start time, accommodation and payment?
- What are the spa hours, the age limit for children, what does pool access cover, and what are the menu prices?
- What are the company details, the hours and prices of the salt lakes' bathing area, and the holiday hours?

## Useful for the next site

- Pool and massage prices are on a poster and a leaflet: typed from the pictures, with the date of the page.
- Facts for both languages were written once and exported to two files per page, so figures cannot differ. The build stops if a page has no twin.
- WordPress keeps 600, 768, 1200, 1536 and 2048 px copies: `variants` in `content/media/` links them, nothing is copied to git.
- `Prices` (Text.tsx) stacks on phones: a name, then one or two prices, each with its own label.
- Overpass was at capacity, so there is no drawn map. The map link uses the place id from the hotel's own embedded map.
