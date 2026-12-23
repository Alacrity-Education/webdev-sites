# motoland

Redesign prototype for Motoland Romania, Râșnov (official site: https://moto-land.ro/). Romanian, English
and French, like the original. Pages read on 22 December 2026. `/robots.txt` gives 404; no terms page.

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

- The texts are undated and the site carries the year 2013. Rental models (motorcycles 2007-2011, Suzuki
  KingQuad 700 model 2007) and the guides' years of experience are shown with that remark and a request to phone.
- The official text about "10 years in off-road, over 5 in enduro tours" and "over 7 years in ATV" was
  left out: it would be wrong today. The pages say "since 2003" and "since 2007" instead.
- Romeo Duicu's years as a mechanic at the Dakar (2010-2012) are only in the French original. The page says so.
- The French ATV page names only chalets for lunch; the Romanian and English ones also name guest houses, so all three
  languages do. The home page says that the texts are undated and asks visitors to phone before booking.
- Booking stays by phone and e-mail. The e-mail links open a message with the questions a tour needs answered.
- Photos and films are linked from moto-land.ro. The two film posters, the logo and the icon are ours (frames
  taken from the films, logo and icon traced). The map is drawn from OpenStreetMap data, which has numbers 3
  and 5 of the street but not 4, so the pin is marked as approximate.

## Open placeholders

- Prices, length and programme of the tours, season, group size, minimum age, licence, equipment, booking terms.
- Photos of the snowmobile tours (a drawing stands there), of the enduro tours, of the team, showroom and workshop.
- Opening hours; who answers for tours, parts and service; legal name and tax number.
- Current rental motorcycles, ATVs and snowmobiles.

## For the next site

- Three languages: one route group per language (`(ro)`, `(en)/en/[[...slug]]`, `(fr)/fr/[[...slug]]`) that share
  `src/app/routes.tsx` and one address table in `src/i18n.ts`. The home page of `ro` needs its own `page.tsx`.
- `crawl.mjs` reports "no unofficial notice" on French pages: it does not know "Site non officiel".
- Old sites often have panoramas about 2000 px wide while their other photos are 800 px. A panorama fills the
  first screen without enlargement.
- Overpass answers 406 to curl's default name; a plain descriptive client name works.
