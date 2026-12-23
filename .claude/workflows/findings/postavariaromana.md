# postavariaromana

Redesign proposal for Postăvăria Română SA, București: Hotel Est, Restaurant Est, Curățătoria Est, Spălătoria auto Est.
Official website https://postavaria-romana.ro/. Romanian only, as on the original. 13 pages. The code started from `hanuldinmeri`.

## What was read, 23 December 2026

Four official websites or parts of one, all of the same company:

- `postavaria-romana.ro`: the company, posts from 2013 and 2014. Its `robots.txt` allows reading, except `/wp-admin/`.
- `hotelest.ro`: the hotel, © 2026, rates from 1 January 2026. No `robots.txt`.
- `restaurantest.ro`: the restaurant, menus of February 2026, Revelion 2027. No `robots.txt`.
- `postavaria-romana.ro/curatatoria-est/` and `/spalatoria-est/`: the dry cleaner and the car wash, pages from 2012 and 2013.

No terms page and no ban on reuse; the footers have general copyright lines. The privacy, cookie and security pages were read too.

## Original menus and where each item went

Each original menu is flat, but the company's home page leads to four businesses with a menu each. Here each business is a group.

| Original | Here |
| --- | --- |
| Company: Acasa | `/` |
| Company: Despre | `/despre#istoric` |
| Company: Download | `/despre#documente`, with a link to the original page |
| Company: Noutati | long-stay offer at `/hotel/tarife#oferte`, advice at `/curatatorie/sfaturi`, space for rent at `/despre#inchirieri`; see "Left out" |
| Company: Contact | `/contact` |
| Hotel: Acasă, Cazare și facilități | `/hotel` |
| Hotel: Tarife, Noutati | `/hotel/tarife`, `#oferte` |
| Restaurant: Acasa, Servicii | `/restaurant` |
| Restaurant: Tarife si pachete and its menu pages | `/restaurant/meniuri` |
| Restaurant: Revelion 2027 | `/restaurant/revelion-2027` |
| Restaurant: Galerie | `/restaurant/galerie`, 24 photos |
| Curățătorie: Acasa, Despre noi, Servicii | `/curatatorie` |
| Curățătorie: tarife, Galerie, Noutati | `/curatatorie/tarife`, `/curatatorie#galerie`, `/curatatorie/sfaturi` |
| Spălătorie: Acasa, Despre noi, Servicii si preturi, Galerie | `/spalatorie-auto`, `#preturi`, `#galerie` |
| Every Contact page and form | `/contact`, one row each, with a link to the original form |
| Policies of the hotel and the restaurant | links at the end of `/contact` |

## Open placeholders (dashed boxes)

1. Hotel: check-in and check-out, payment, cancellation, parking, pets.
2. Hotel: prices of the offers for Arena Națională and for fairs.
3. Restaurant: opening hours, whether it serves outside events, seats in each hall.
4. Dry cleaner and car wash: opening hours, e-mail, a current price list.
5. Company: current shareholder documents, space for rent with sizes and prices, historical photos.

## Where official pages differ

- Fixed phones: the page headers of the company, the dry cleaner and the car wash show 021 255 77 14; the contact pages show 021 255 00 44 (company, car wash) and 021 255 01 68 (dry cleaner). Both kinds are listed on `/contact`, the contact page's number first for the company and the dry cleaner.
- The hotel is at Șos. Pantelimon 23, everything else at Șos. Morarilor 1, more than 2 km away. The home page says so.
- Rooms are counted as matrimoniale, king-sized, twin and apartments, and priced as single, double, twin and apartment. Both are shown as published, without linking one to the other.
- Bottled wine costs +20–35 lei a person in three menus and +8–12 lei in the events menu. The page says it costs extra.
- Laundry list: item 67 has 45,50 for urgent work and item 84 has 35,50 for children's articles, not exactly 150% and 70%. Copied as published. "Jucarii plus mici" stands there twice, at 6 and 8 lei; both rows are kept.
- The wedding menu lists fish and sarmale side by side, the christening menu "fish or sarmale".

## Left out

- Names of staff in the menus and in the rental post. Their numbers are shown without names.
- The offer "the fifth wash is free" and the 2013 party menu: too old. Drinks sold at the car wash.
- The 2014 post about the kindergarten "La Turn", run by a separate foundation.
- One photo that shows guests with a child, photos with readable order slips, photos where another company's brand is the subject.
- The hotel photo with two stars on the sign, because the hotel states three.

## Choices to know

- Black and white come from the sheep mark, orange from the hotel's logo. The half-black disc is the only motif: bullets, years, and the two halves under the first photo.
- The mark is traced from the published 145 px logo, without the text around it.
- Rates and menu prices stand once, in `content/globals/offer.json`; the home page and the inner pages read them.
- `from` and `until` on any block, and `until` on a menu link, show or hide it by day or by day and hour in Romanian time (`src/components/Show.tsx`). Revelion 2027 goes from the home page, menu and footer on 1 January 2027 at 08:00, because the programme runs past midnight until after 05:00; its page then says the party has ended.
- The number in the header is that of the business whose pages are open.
- Four hotel photos in `public/images/` are cropped copies: the published files have a coloured frame or black bars.
- The menu becomes a list below 1360 px, because the header has six items, a button and a phone number.

## For the next site

- An event that runs past midnight needs an end hour, not only an end day.
- A company page can be old while each business has its own current website. Follow the links of the home page before calling prices or menus missing.
- A header with seven entries and a phone number did not fit at 1280 px although `menu-test.mjs` passed. Compare `scrollWidth` with the window at 320 px and just above the menu breakpoint.
