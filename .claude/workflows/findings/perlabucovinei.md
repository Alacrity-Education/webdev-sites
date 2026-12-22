# perlabucovinei

Redesign proposal for Pensiunea Perla Bucovinei, Voroneț, Gura Humorului, https://perlabucovinei.ro/. Romanian. Ten pages.
Sister of `hotelmaxim`: same code, own menu, colours, font (Cabin) and first screen (photo on the left, red panel on the right).

## What was read, 22 December 2026

There is no `robots.txt` file and no terms page; the footer has a plain copyright line.
Read: home, Locatie, Servicii, Tarife, Galerie, Obiective, Contact, Rezervari, Carte de oaspeti, the three offers (PDF) and the presentation of the POR project (PDF).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| ACASA | `/` |
| LOCATIE | `/locatie`: `#harta`, `#distante` |
| SERVICII | `/servicii`: `#facilitati`, `#restaurant`, `#zona`, `#tur` |
| TARIFE | `/tarife`: `#oferte`, `#tarife`, `#camere`, `#apartament`, `#conditii` |
| GALERIE | `/galerie`: `#exterior`, `#interior`, `#restaurant`, `#camere`, `#filme`; link to the full gallery |
| OBIECTIVE | `/obiective`: `#voronet`, `#humor` |
| CONTACT | `/contact`; the message form is a link to the official page |
| Rezervari (side button) | `/rezervari`, the one highlighted button; leads to the pension's own booking page, phones and e-mail |
| Offertă Specială (side button), three offer links | `/oferte`, one section per offer; cards on the home page and on `/tarife` |
| Carte de Oaspeti (side button) | `/carte-de-oaspeti` (footer): four dated messages without names |
| PROIECT POR, Prezentare proiect POR | footer, links to the documents |
| Abonare Newsletter (side button), Facebook box | left out: the addresses could not be checked |

The original menu has no groups, so this one is flat too.

## Open placeholders (dashed boxes on the pages)

1. Restaurant opening hours and the menu with prices.
2. Cancellation and payment terms for ordinary stays.

Not published either, and said in the text: the date of the rate table, rates for 23–31 December, prices of the transfer and of the guided tour.

## Choices to know

- Capacity: the home page says 10 rooms, the rates page 12 double rooms and one apartment (30 places). The rates page is used; `/tarife` says so.
- Apartment: the Christmas offer lists a double bed in the living room, the New Year one does not. `/tarife` says so.
- Voroneț monastery is 300 m away according to the autumn 2026 offer; the location page says "in the immediate vicinity".
- Distances: the text of the location page gives one range for the painted monasteries, its table gives one figure for each. The table is used.
- Prices and hours from the undated rates page carry a request to phone first on every page that repeats them.
- The indoor pool at Ariniș has two different sizes in the sources, so its size is left out.
- Four stars: stated by the pension on its pages, in its logo and in its offers.
- The logo is traced from the published file. Its small third line is left out because it cannot be read at this size.
- `og.jpg` uses photo 39, which carries no photographer's credit. Photos with a credit are never cropped at that edge in a file of ours.

## Dated offers

- Data: `offers` in `content/globals/offer.json` (`from`, `to`, `due`, `fixed` for packages with one arrival day). State: `src/lib/offers.ts`. Cards and labels: `src/components/OfferStatus.tsx`. Blocks: `offers` and `offerDetails`.
- The browser works out "starts on", "last day", "running" and "ended", in Romanian time; ended offers move last. Tested on 22, 23, 25 and 28 December and on 1 and 6 January.
- After 2 January 2027 all three have ended. Look for new offers before a presentation after that day.

## For the next site

- Rates with several columns: `rates.columns` and `prices` in `offer.json`; the rows stack on phones.
- `facts` (term and text; `line` puts the value at the right) covers conditions, distances and activities.
- Small published pictures (300 px) keep their own size in the `sights` block instead of being enlarged.
- When a script adds word joiners to texts, leave `slug` out: the page address silently became another one, and only opening it showed the error.
