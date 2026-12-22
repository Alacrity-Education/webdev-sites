# romalumil

Redesign prototype for S.C. ROMALUMIL S.R.L., brand name Romcco, Galați. Source: https://romalumil.ro/ (Romanian, read on 22 December 2026). `robots.txt` asks for 10 seconds between requests.

## Original menu and where each item went

The original has two lists in the left column, without dropdowns.

| Original | Here |
| --- | --- |
| Acasa `/` | `/` |
| Reclame `/reclame` | `/reclame`: link to the YouTube video, audio played from the official address |
| Localizare `/map/node` | `/localizare`: three shops and the workshop |
| Contact | `/contact`: phone numbers by place, offers and jobs |
| Produse (heading) | Dropdown "Produse", moved up to second place |
| Produse: Usi si ferestre `/content/usi-si-ferestre` | `/usi-si-ferestre` |
| Produse: Feronerie `/feronerie` | `/feronerie` |
| Produse: Accesorii `/accesorii` | `/accesorii` |
| Beside the menu: "Oferta curenta", "Anunt angajare" | A row each on `/contact`, with a link to the official site |

## Open placeholders

- Aluminium doors and windows, roller shutters, vertical blinds: named in the company's flyer, not described anywhere.
- Photos of Romcco's own work, shops and workshop.
- E-mail address, company registration data, registered office.
- Dates for the opening hours, the offer and the job notice.

## Notes

- The offer and the job notice have no date. Their terms and figures are not repeated; the visitor is asked to phone.
- The opening hours have no date either. Every page that shows them says so and asks to phone first.
- Fitting is mentioned only in the flyer ("Montăm acum"), so it is listed with "ask about terms".
- The glass maker Guardian appears only as a logo on the flyer, beside GEALAN and Roto. The home page says so and gives no glass types.
- The locality of the workshop is not named: the official address is only "DN26, KM 6, incinta Iricad". It is written as published.
- The official map has three markers, used for the map links. The shop in Str. 1 Decembrie 1918 has none, so its link is a search for the address and is labelled so.
- All addresses, hours and phones are in `content/globals/places.json`; the home page, `/localizare`, `/contact` and the footer read them from there.
- The page about windows gives 5 chambers only beside the picture of profile 3001/3099, so the summary does not give a number for 3008/3093.
- The four profile pictures have small captions printed in their right half. `Profile` shows only the left half and repeats the captions as a numbered list, so no changed copies were needed.
- File names do not match what the pictures show: `usa.jpg` is a terrace door, `fereastra.jpg` a living room with two windows. Look at each picture under its own name before describing it.
- `public/romcco.svg` is the logo redrawn from the 297 px picture, without the thin outline around it.
- Motif: the two arched windows inside the logo's "m". They frame the first photo (`clip-path` with `objectBoundingBox`, so it scales) and the three product pictures. When the photo does not load, they turn into the logo's yellow windows.
- `lib.mjs` keeps to the Crawl-delay: with 10 seconds, `crawl.mjs` needs about three minutes for 15 photos. Photos already downloaded can be put into its cache folder first, so the browser tests do not ask for them again.
- Code started from the `bobsteel` branch.
