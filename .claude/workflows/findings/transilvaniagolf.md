# transilvaniagolf

Source: https://transilvaniagolf.ro/ (Romanian only), read on 22 December 2026.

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
| Galerie | `/galerie`; photo 12 is not used (same view as 15) |
| Contact | `/contact`, the highlighted button |
| Ofera sprijin (home page) | `/club#sprijin` |

## Which source was used

- Fees: the list for season 2023.
- TGC Back Nine is shown as planned.
- Phones: the two on the contact page everywhere; the shop's own list only on `/magazin`.
- Shop in Cluj-Napoca: Calea Baciului 2-4, as on the shop page.
- Support form: form 230 (personal income tax), linked with its year, 2019.

## Questions for the club

- What are the opening hours, season dates and current fees?
- What is the calendar, with the entry conditions?
- When is the next beginners' session, how long is a lesson and what does it cost?
- What are the par, hole lengths and scorecard?
- Are there guest rooms, at what prices, and how does one become a member?
- What are the street address and access road?
- Which form 230 applies this year, and which events should be listed?
- Is the TGC Back Nine planned or under construction?

## Useful for the next site

- `src/blocks/site/Holes.tsx` draws a golf course as numbered cups, planned ones dashed.
- `src/blocks/site/Lists.tsx`: price list with its date beside it, dated lists, years in closed panels.
- Photos keep the club's address as the largest `srcset` entry; the 480 and 960 px copies are ours. One photo over 1 MB uses only our copies.
- Logo traced with `potrace` from the alpha channel, enlarged 16 times. Without `--flat` each letter is its own path, so the drawing can be used without the words.
- Overpass answers 406 to curl's default name; a generic client name works.
- `shot.mjs` left one gallery photo blank in full-page pictures at 1440 px. In the viewport it was there.
- Jost has ș, ț and lining figures, and suits a site whose own typeface is Futura.
