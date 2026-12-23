# ordinulcavalerilormedias

Asociația „Ordinul Cavalerilor de Mediaș”, https://www.ordinulcavalerilordemedias.ro. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| HOME | `/`, with the full presentation in `/despre` and the shows in `/spectacole` |
| Despre Asociatie > ISTORIE | Despre Asociație > Istorie: `/istorie` |
| (home page text) | Despre Asociație > Prezentare, Spectacole și animație stradală |
| Evenimente OCM-SCM (years 1999–2016, 2025, 2026) | `/evenimente`, `/evenimente/<year>` |
| Straja Cetatii Medias | `/straja` |
| Despre MEDIAS > ISTORIE | `/istoria-mediasului`, condensed into dates; full text linked |
| Despre MEDIAS > LEGENDE | `/legende`, retold briefly; full text linked, because the author is a third person |
| Linkuri | `/linkuri` |
| CONTACT | `/contact` |

Home page links: the films are on `/` and `/despre`; Facebook and YouTube are in the footer and in `/linkuri`.
The two 2018 brochures are not linked. Their facts are on
`/spectacole`, `/despre` and `/evenimente/2017`.

## Questions for the association

- Which phone number does the association have, how does one join, and where and when are the meetings and workshops?
- What are the length, price and technical needs of each show?
- What did "Vreau să devin cavaler" and "Curs de istorie locală" consist of?
- On which days and route does the Straja patrol, who are its members, and what do the signs on its shields mean?
- Can the association send the chronicle for 2017–2024, an account of the 2026 edition and the events for 2027?
- Who wrote the two texts on the history of Mediaș?
- Which were the dates of the 2025 competition? The site uses the regulation (1 October – 22 November, two award ceremonies).
- Which countries are in the international plans? The site uses the list of the home page.
- On which date was the 2007 Christmas show? The chronicle's date is kept as written.
- How are the editions of the Suceava festival numbered? The pages keep the numbers as written.
- What took place in 2025, and on which street was `18-straja-cetatii` taken?

## Choices

- Media partners 2025: Monitorul de Mediaș, from the October poster, is listed too.
- The 2025 rows come from the regulation and the poster.
- The caption of `18-straja-cetatii` gives the year.
- The legend page is declared fictional by the association. The note is at the top of the page.

## For the next site

- Brochure pages (2480x3508) were the best source of photographs: each picture was cropped out, with the photographer's signature kept.
- Group photographs of re-enactors often include children at the edges. `18-straja-cetatii` is cropped for that reason.
- Chronicles: `content/years/<year>.json` with `{when, place, text}` rows. Old Romanian month names get today's month in brackets, in `Entries`.
- The logo was redrawn as SVG by hand over an enlarged copy; `potrace` was too rough at 120 px.
- Pictures of 160 px look blurred in a normal gallery: use `"small": true` on the block.
- A ready port can belong to another site: check the page title.
