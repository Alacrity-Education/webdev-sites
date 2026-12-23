# perlabucovinei

Prototype for Pensiunea Perla Bucovinei, Voroneț, Gura Humorului, https://perlabucovinei.ro/. Romanian. Ten pages.
Sister of `hotelmaxim`: same code, own menu, colours, font (Cabin) and first screen (cream, title across the top, photo 39 at its own size, text in a narrow column).

## What was read, 22 December 2026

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
| Rezervari (side button) | `/rezervari`, the one highlighted button; leads to the pension's own booking page and phones, the two ways its rates page names |
| Offertă Specială (side button), three offer links | `/oferte`, one section per offer; cards on the home page and on `/tarife` |
| Carte de Oaspeti (side button) | `/carte-de-oaspeti` (footer): four dated messages without names |
| PROIECT POR, Prezentare proiect POR | footer, links to the documents |
| Abonare Newsletter (side button), Facebook box | footer, external links with the addresses from the official pages; neither was opened |

The original menu has no groups, so this one is flat too.

## Questions for the pension (dashed boxes on the pages)

1. What are the restaurant opening hours and the menu with prices?
2. Which cancellation and payment terms apply to ordinary stays?
3. From what date is the rate table, what are the rates for 23–31 December, and what do the transfer and the guided tour cost?
4. How many rooms and places are there?
5. Is there a double bed in the living room of the apartment?
6. What is the size of the indoor pool at Ariniș?
7. Does the pension read the e-mail address?
8. Can the pension send full photos of the dishes of photos 54 to 56?

## Choices to know

- Capacity: 12 double rooms and one apartment (30 places), from the rates page.
- Apartment: `/tarife` says what each offer lists.
- Voroneț monastery: 300 m, from the autumn 2026 offer.
- Distances come from the table of the location page.
- Prices and hours from the rates page carry a request to phone first on every page that repeats them.
- The size of the indoor pool at Ariniș is not given.
- The e-mail address is on `/contact` and in the footer, not offered for booking.
- Dish photos 54 to 56 are not shown.
- Four stars: stated by the pension on its pages, in its logo and in its offers.
- The logo is traced from the published file, without its small third line.
- `og.jpg` uses photo 39, which carries no photographer's credit. Photos with a credit are never cropped at that edge in a file of ours.

## Dated offers

- Data: `offers` in `content/globals/offer.json` (`from`, `to`, `due`, `fixed` for packages with one arrival day). State: `src/lib/offers.ts`. Cards and labels: `src/components/OfferStatus.tsx`. Blocks: `offers` and `offerDetails`.
- The browser works out "starts on", "last day", "running" and "ended", in Romanian time; ended offers move last. Tested on 22, 23, 25 and 28 December and on 1 and 6 January.
- After 2 January 2027 all three have ended: look for new offers then.

## For the next site

- Rates with several columns: `rates.columns` and `prices` in `offer.json`; the rows stack on phones.
- `facts` (term and text; `line` puts the value at the right) covers conditions, distances and activities.
- Small published pictures (300 px) keep their own size in the `sights` block instead of being enlarged.
- When a script adds word joiners to texts, leave `slug` out: the page address silently became another one, and only opening it showed the error.
