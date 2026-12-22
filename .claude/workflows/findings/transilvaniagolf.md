# transilvaniagolf

Source: https://transilvaniagolf.ro/ (Romanian only), read on 22 December 2026. No robots.txt rules, no terms page.

## Original menu and where each item went

Nine items plus Contact and Galerie, no groups. To stay near seven, Membri, Evenimente and Galerie sit under Club.

| Original | Here |
| --- | --- |
| Home | `/` |
| Club | `/club` |
| Membrii | `/membri`: fees and conditions; the tables with names and handicaps are linked |
| Teren | `/teren` |
| Facilitati | `/facilitati` |
| Academy | `/academy` |
| Turnee | `/turnee`: every date from 2013 to 2020; winners are linked, not copied |
| Evenimente | `/evenimente` |
| Magazin | `/magazin` |
| Galerie | `/galerie`; photo 12 is left out, being the same view as 15 |
| Contact | `/contact`, the highlighted button |
| Ofera sprijin (home page) | `/club#sprijin` |

## Which source was used

- Fees: the list for season 2023, the newest one published. The page gives no separate year for membership fees.
- TGC Back Nine: the Club page says planned, the Teren page says under construction. The site says planned and names both.
- Phones: the two on the contact page everywhere; the shop's own list only on `/magazin`.
- Shop in Cluj-Napoca: Calea Baciului 2-4, as on the shop page. A letter to the club from 2014, linked on `/academy`, has number 204.
- Support form: it is form 230 (personal income tax), filled in for 2019, and is linked with that year.
- The 2019 and 2020 CAV events both carry number six in the source; copied as published.

## Open placeholders

Opening hours and season dates; current fees; calendar after 2020 and entry conditions; next beginners' session, lesson
length and price; par, hole lengths and scorecard; guest rooms and their prices; how to become a member; street address
and access road; this year's form 230; events after 2013.

## Useful for the next site

- `src/blocks/site/Holes.tsx` draws a golf course as numbered cups, planned ones dashed.
- `src/blocks/site/Lists.tsx`: price list with its date beside it, dated lists, years in closed panels.
- Photos keep the club's address as the largest `srcset` entry; the 480 and 960 px copies are ours. One photo over 1 MB uses only our copies.
- Logo traced with `potrace` from the alpha channel, enlarged 16 times. Without `--flat` each letter is its own path, so the drawing can be used without the words.
- Overpass answers 406 to curl's default name; a generic client name works.
- `shot.mjs` left one gallery photo blank in full-page pictures at 1440 px. In the viewport it was there.
- Jost has ș, ț and lining figures, and suits a site whose own typeface is Futura.
