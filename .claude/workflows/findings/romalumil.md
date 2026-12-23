# romalumil

Redesign prototype for S.C. ROMALUMIL S.R.L., brand name Romcco, Galați. Source: https://romalumil.ro/ (Romanian). `robots.txt` asks for 10 seconds between requests.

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

- Aluminium doors and windows, roller shutters, vertical blinds: named in the company's flyer. Which models, systems and sizes?
- Photos of Romcco's own work, shops and workshop.
- E-mail address, company registration data, registered office.
- Dates for the opening hours, the offer and the job notice.

## Notes

- Are the offer and the job notice still valid? Visitors are asked to phone.
- Are the opening hours current? Pages that show them ask visitors to phone first.
- On what terms does the company fit windows, and which types of glass does it use? Both are listed with "ask by phone".
- Which locality is the workshop in? Its address is written "DN26, KM 6, incinta Iricad".
- The map link of the shop in Str. 1 Decembrie 1918 searches for the address; the others open a point.
- All addresses, hours and phones are in `content/globals/places.json`; the home page, `/localizare`, `/contact` and the footer read them from there.
- How many chambers does profile 3008/3093 have? The summary gives no number for it.
- `Profile` shows the left half of each profile picture and repeats its captions as a numbered list, so no changed copies were needed.
- `public/romcco.svg` is the logo redrawn from the 297 px picture, without the thin outline around it.
- Motif: the two arched windows inside the logo's "m". They frame the first photo (`clip-path` with `objectBoundingBox`, so it scales) and the three product pictures. When the photo does not load, they turn into the logo's yellow windows.
- `lib.mjs` keeps to the Crawl-delay: with 10 seconds, `crawl.mjs` needs about three minutes for 15 photos. Photos already downloaded can be put into its cache folder first, so the browser tests do not ask for them again.
- Code started from the `bobsteel` branch.
