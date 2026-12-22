# curteabrasoveana

Redesign proposal for Curtea Brașoveană, a guest house in Brașov, https://curteabrasoveana.ro/. Romanian and English, as on the original (`en.curteabrasoveana.ro`). Twelve pages in each language.

## What was read, 22 December 2026

`robots.txt` allows everything except `/wp-admin/`. There is no terms page; the footer has a plain copyright line (2012).
Read in both languages: Prezentare, Localizare, Camere and its five room pages, Tarife, Galerie, Contact. Also the GDPR notice.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| English (top bar) | language link in the menu; leads to the same page |
| GDPR Protecția datelor personale (top bar) | footer, link to the official page |
| Prezentare | `/prezentare` |
| Localizare | `/localizare` |
| Camere | group with the same name: `/camere` first, then the five room pages |
| Camera dublă, triplă, qvadruplă, junior suite, apartament | `/camera-dubla`, `/camera-tripla`, `/camera-cvadrupla`, `/junior-suite`, `/apartament` |
| Tarife | `/tarife` |
| Galerie | `/galerie` |
| Contact | `/contact` |

Booking is by phone or e-mail, as today. There is no form and no highlighted booking button.

## Open placeholders (dashed boxes on the pages)

1. Reception hours, check-in and check-out times, payment, deposit, cancellation, prices for children.
2. Parking, distances to the station and the centre.
3. Opening hours and terms for the sauna, fitness room and barbershop.

## Choices to know

- "Pensiune", not "hotel": the presentation page, the room page and the sign on the house all say pensiune with four stars. The official page header says "Hotel de Lux".
- Prices come from the Romanian price list, changed on 21 March 2026. They stand once, in `content/globals/offer.json`, and every page takes them from there with the same note and a request to confirm by phone.
- Triple room for one person (100 EUR/day): only on the room's page of May 2025. The room page here says so.
- Single beds in the suite: 0.9 m on the price list, 1 m on the suite's page. The newer one is used, with a note.
- Local taxes are in lei, as on the Romanian list. The official English page gives them in euro (1 and 1.4 EUR).
- The fax number is only on the official English contact page; the contact page here says so.
- Photos `12.jpg` and `30.jpg` are not used: a board in them shows older prices.
- Stars, room numbers and the 38 places come from the presentation page, last changed in February 2018. The source line says so.
- The date a page was changed comes from `/wp-json/wp/v2/pages`.

## For the next site

- Rooms shown in cards with photo, beds and prices let a visitor choose on the first page; one file feeds the cards, the room pages, the price list and the gallery (`src/blocks/Rooms.tsx`).
- Upright photos take two rows in the photo grid (`.photos .tall`), so nothing important is cut.
  Give them `width: 100%; aspect-ratio: 2 / 3`: without the ratio, two upright photos side by side shrink to thin strips, and without the width they grow wider than their column.
- WordPress lists all sizes of a photo in `/wp-json/wp/v2/media` (`media_details.sizes`). Use them for `srcset`.
- Most room photos exist only at 553 px. Keep them at about that width.
- Check the header at 320 px with a script too: a page can be a few pixels too wide while the menu test passes.
