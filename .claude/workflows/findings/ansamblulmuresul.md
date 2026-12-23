# ansamblulmuresul

Ansamblul Artistic Profesionist „Mureșul” / Maros Művészegyüttes, Târgu Mureș. Two official websites:
https://ansamblulmuresul.ro (Romanian) and https://www.marosme.ro (Hungarian). Read on 22 December 2026.

## Original menus and where each item went

| Romanian site | Here |
| --- | --- |
| Prima pagină | `/`; its history text is on `/ansamblul` |
| Echipa | `/ansamblul/echipa` |
| Spectacole | `/spectacole` (menu „Spectacole”, with Program and Festivaluri) |
| Galerie | `/galerie` |
| Revista presei | `/noutati/revista-presei` |
| Contact: Anunțuri, declarations, salary transparency | `/contact#anunturi`, `/contact#informatii-publice`; documents stay on the official site |
| Link to the Hungarian site | language switch |

| Hungarian site | Here |
| --- | --- |
| Nyitóoldal (news) | `/hu`, `/hu/hirek` |
| Együttes: Történelem, Társulat, Koreográfusaink, Egyesület | `/hu/egyuttes`, `.../tarsulat`, `.../koreografusok`, `.../pro-folk-dance` |
| Előadások: Műsoraink, Program | `/hu/eloadasok`, `/hu/program`; festivals gathered on `/hu/fesztivalok` |
| Sajtó | `/hu/hirek/sajto` |
| Média: Fotók, Videók | `/hu/galeria`, `/hu/galeria/videok` |
| Kapcsolat | `/hu/kapcsolat` |
| Side column: tickets, Facebook, YouTube, supporters | `/hu/jegyek`, footer, association page |

Both languages have the same pages. The menu is in `src/site/menu.ts`, all addresses in `src/site/routes.ts`.

## What to change where

- Performances: `content/performances.ts`. A line with a future date shows on the front page and under „Urmează”; after that day it moves to the past list by itself, in the visitor's browser.
- Shows `content/shows.ts`, news `content/news.ts`, prices, contacts, documents, press and videos `content/info.ts`, people `content/people.ts`, photos `content/images.ts`.

## Questions for the ensemble

- Romanian section: descriptions and photos of the shows, current list of members (the names and portraits shown are those of the official Romanian page), biographies of the choreographers?
- Which performances come next?
- Which booking and box office hours apply? The booking telephone (weekdays 8–16) and the box office (daily 13–14 and 17–18) are shown, the second with its source.
- On which date in 2025 was „Szép Palkó” played, and the folklore show in Sovata?
- Where exactly is the hall? The map link searches for the address on OpenStreetMap.

## Choices

- The director is shown as „director”.
- The Romanian texts about the Hungarian section, and the Hungarian ones about the Romanian section, are translations or summaries made for this prototype. Native speakers should read them.
- Mobile numbers of staff are not shown; the booking line is the institution's own.

## For the next site

- An organisation can have one website per language, with different content. Read both, then give both languages the same pages.
- County councils publish yearly activity reports and tariff annexes of their institutions: dates, prices, premieres and staff numbers. `.xls` annexes can be read with `xlrd` in a Python environment outside the repository.
- In a list of titles next to a list of embedded videos, compare the titles with YouTube's `oembed` answer before pairing them.
- Photos of 5 to 10 MB got copies at 480, 960 and 1600 px in `public/images/`; the others are linked.
