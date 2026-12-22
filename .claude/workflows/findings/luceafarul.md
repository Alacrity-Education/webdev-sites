# luceafarul: Teatrul pentru Copii și Tineret „Luceafărul” Iași

Source: https://luceafarul-theatre.ro, read on 22 December 2026. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | the logo |
| Program | `/program` |
| Noutăți | `/noutati`, first in its dropdown |
| Noutăți > Activitate artistică | `/noutati/activitate-artistica`, ten articles in full, archive link |
| Noutăți > Anunțuri de interes public | `/noutati/anunturi-de-interes-public`, latest ones linked to the official documents, archive link |
| Noutăți > Apariții în presă | `/noutati/aparitii-in-presa`, all of them, linked |
| Repertoriu | `/repertoriu`, 53 shows, each with a page at `/spectacole/<slug>` |
| Repertoriu > sala mare, sala mică, tineret | `/repertoriu/sala-mare`, `/sala-mica`, `/tineret` |
| Repertoriu > Video | `/repertoriu/video` |
| Echipa | `/echipa` |
| FITPTI | `/fitpti`, with a table of all 19 editions |
| FITPTI > 2026 | `/fitpti/2026`, with the programme day by day |
| FITPTI > 2025 to 2015 | external links to the official pages |
| Blog | `/blog`, latest five with a link to each full text |
| Bilete | `/bilete`, the highlighted button |
| Contact | `/contact` |
| Home page tabs (festivaluri, premiere, turnee, premii) | external links on `/noutati`, "Arhive pe teme" |
| Footer: privacy policy | external link in the footer |

## Where official pages differ, and what is used

- Ticket office, Sunday: `/bilete-cu-locuri...` (October 2026) says 9-18:30, `/contact` (October 2025) says 10-13 and 16-19. Used 9-18:30.
- Ținutul mofturilor: 60 minutes on the show page (2 October 2026), 50 in the earlier festival programme. Used 60; the festival programme on `/fitpti/2026` keeps its own text.
- Hansel și Gretel: 4+ in the summary, "over 3" in the text. Used 4+.
- Casa copiilor imaginari is 1 h 30 min.
- Crăiasa Zăpezii: age 4+ comes from the article of 30 November 2026, the hall from the programme.

## Placeholders

- Ticket office hours from 23 December to 4 January (the "open now" line says to phone during those days and on legal holidays).
- Refund rules and accessibility information.
- Programme after 31 January 2027.
- Recommended age: Muzicanții din Bremen, Privighetoarea, Alexandru Lăpușneanul.
- Duration, hall or description on some show pages; each is marked "De completat".

## Notes for the next site

- WordPress sites answer `/wp-json/wp/v2/posts?categories=<id>&_fields=date,link,title,content`: one request instead of one page per article.
- Show data is one file per show in `content/shows/`; the programme is `content/globals/program.json` and refers to shows by slug. A wrong slug fails the build.
- A ticket office with two intervals a day does not fit `dates.ts`. `src/site/time.ts` has a version that takes several intervals and a period with unknown hours.
- To avoid an empty flash and a hydration mismatch, `useNow(built)` starts from the build time and then switches to the real time.
- `crawl.mjs` asks for linked photos three at a time. With 200 photos on one site, run a copy that takes one per second.
- Fixed ports such as 4871 are often taken by another site: check the page title first.
- Photos with children among the audience were left out (one gallery photo, and the main photo of Miko was replaced with one of the actress).
- `getShows()` returns new objects on each call. Compare shows by `slug`, not with `===`: a show was listed among its own "other shows".
- Pages outside a menu group's addresses (`/spectacole/...`) need `section` on that group in `links.ts`, or the menu marks nothing as current.
- A web address written out in an article is wider than a phone. Give running text `overflow-wrap: anywhere` and check articles too, not only the main pages.
- Checked on 22 December 2026 against the official pages: programme, prices, ages, durations, casts, team and festival programme.
- YouTube answers 200 for private videos too. Ask `https://www.youtube.com/oembed?format=json&url=<address>`: 401 or 403 means look closer. The 2015 festival trailer is private, so it is not in the video list.

## Fixed after the independent check, 22 December 2026

- Ticket office on Sunday: both official versions are shown under the hours. The "open now" line says "open" only when both agree, and otherwise asks to phone.
