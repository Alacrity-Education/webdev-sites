# ansamblulmuresul

Ansamblul Artistic Profesionist „Mureșul” / Maros Művészegyüttes, Târgu Mureș. Two official websites:
https://ansamblulmuresul.ro (Romanian) and https://www.marosme.ro (Hungarian). Read on 22 December 2026.
Neither has a robots.txt or a notice about a new website. Proof of activity: premiere on 28 October 2026
(marosme.ro news), tariffs for 2026–2027 (county council decision 94/30.07.2026), activity report for 2025.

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

## Placeholders and things to confirm

- Romanian section: descriptions and photos of the shows, current list of members with portraits, biographies of the choreographers.
- No upcoming performance was announced on 22 December 2026, on either website or on bilete.visitmures.com.
- Director: the 2025 report has him signing as manager and the Hungarian site says director; the Romanian contact page and the council's page still say interim. Shown as „director”.
- Box office hours: the Hungarian site says weekdays 8–16, the Romanian contact page daily 13–14 and 17–18. The first is shown, as the more recent.
- One folklore show in Sovata has two dates in two 2025 reports (12 October, 12 November); it is left out.
- The Romanian texts about the Hungarian section, and the Hungarian ones about the Romanian section, are translations or summaries made for the proposal. Native speakers should read them.
- Mobile numbers of staff are not shown; the booking line is the institution's own.

## For the next site

- An organisation can have one website per language, with different content. Read both, then give both languages the same pages.
- County councils publish yearly activity reports and tariff annexes of their institutions: dates, prices, premieres and staff numbers. `.xls` annexes can be read with `xlrd` in a Python environment outside the repository.
- In a list of titles next to a list of embedded videos, compare the titles with YouTube's `oembed` answer before pairing them.
- Photos of 5 to 10 MB got copies at 480, 960 and 1600 px in `public/images/`; the others are linked.
