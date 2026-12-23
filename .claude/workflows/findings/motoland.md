# motoland

Prototype for Motoland Romania, Râșnov (official site: https://moto-land.ro/). Romanian, English
and French, like the original.

## Original menu and where each item went

| Original (RO) | Here |
| --- | --- |
| ACASA | Acasă |
| DESPRE NOI | Despre noi |
| TURURI OFF-ROAD: ENDURO, ATV, SNOWMOBILE | "Tururi off-road" dropdown with the same three pages |
| CONTACT | Contact, and the contact block at the end of the home page |
| Side column: Tururi de sezon (links to enduro and ATV) | the tour cards on the home page |
| Side column: Galerie foto, video, panorame | Galerie foto (46 photos, 3 panoramas, 2 films) |
| Side column: Piese si accesorii, Race assistance | "Piese și service" on the home page (`/#piese`, `/en#parts`, `/fr#pieces`) |
| Side column: English, Français | RO EN FR in the header and the footer |
| Side column: address, phones, Facebook | contact block and footer |

## Decisions

- Descriptions carry one request to phone.
- "Since 2003" and "since 2007" are used instead of a number of years, so they stay right.
- Lunch is at chalets, guest houses or outdoors, in all three languages.
- Booking stays by phone and e-mail. The e-mail links open a message with the questions a tour needs answered.
- Photos and films are linked from moto-land.ro. The two film posters, the logo and the icon are ours (frames
  taken from the films, logo and icon traced). The map is drawn from OpenStreetMap data, which has numbers 3
  and 5 of the street but not 4, so the pin is marked as approximate.

## Questions for the firm

- What are the prices, length and programme of the tours, the season, group size, minimum age, licence, equipment and booking terms?
- Can the firm send photos of the snowmobile tours (a drawing stands there), the enduro tours, the team, the showroom and the workshop?
- What are the opening hours, who answers for tours, parts and service, and what are the legal name and tax number?
- Which motorcycles, ATVs and snowmobiles are for rent today?
- Who are the guides?

## For the next site

- Three languages: one route group per language (`(ro)`, `(en)/en/[[...slug]]`, `(fr)/fr/[[...slug]]`) that share
  `src/app/routes.tsx` and one address table in `src/i18n.ts`. The home page of `ro` needs its own `page.tsx`.
- `crawl.mjs` reports "no unofficial notice" on French pages: it does not know "Site non officiel".
- A site can have panoramas about 2000 px wide while its other photos are 800 px. A panorama fills the
  first screen without enlargement.
- Overpass answers 406 to curl's default name; a plain descriptive client name works.
