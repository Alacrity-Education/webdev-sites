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
The two 2018 brochures are not linked, because their last page has personal mobile numbers. Their facts are on
`/spectacole`, `/despre` and `/evenimente/2017`.

## Open placeholders

- Association phone; how to join; place and schedule of meetings and workshops.
- Length, prices and technical needs of each show.
- What "Vreau să devin cavaler" and "Curs de istorie locală" consisted of.
- Patrol days and route of the Straja, its members, the meaning of the signs on its shields.
- Chronicle for 2017–2024 (2017 has one entry, from the brochure), an account of the 2026 edition, events for 2027.
- Authors of the two texts on the history of Mediaș.

## Facts to confirm

- Competition 2025: the regulation (1 October – 22 November, two award ceremonies) was used, not the press release (1–10 October).
- International plans: the home page list was used (Bulgaria, Turkey, Croatia, Hungary), not the brochure's.
- 2007: a Christmas show is dated 19 Brumărel (October) in the chronicle. Kept as written.
- Suceava festival: numbered VII in 2013, VIII in 2014, XIX in 2015 and XX in 2016. Kept as written.
- The legend page is declared fictional by the association. The note is at the top of the page.

## For the next site

- Brochure pages (2480x3508) were the best source of photographs: each picture was cropped out, with the photographer's signature kept.
- Group photographs of re-enactors often include children at the edges. `18-straja-cetatii` is cropped for that reason.
- Chronicles: `content/years/<year>.json` with `{when, place, text}` rows. Old Romanian month names get today's month in brackets, in `Entries`.
- The logo was redrawn as SVG by hand over an enlarged copy; `potrace` was too rough at 120 px.
- A ready port can belong to another site: check the page title.
