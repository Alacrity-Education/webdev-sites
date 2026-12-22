# culturansura

Theatre association from Sălaj that plays in barns and yards. Official site: https://culturansura.ro (Romanian only). Pages read: 31, in December 2026.

## Original menu and where each item went

| Original | Here |
|---|---|
| Prima pagină | `/` |
| Spectacole (11 shows) | `/spectacole` and one page per show |
| Proiecte (18 projects) | `/proiecte` and one page per project |
| Contact (block at the foot of the page) | `/contact`, highlighted button |
| Front page: story, team, first years, hosts, friends, awards | `/despre-noi` |
| Front page: get involved, Form 230, newsletter | `/implica-te` (the newsletter form stays a link to the official site) |
| Programme lists inside each project | also gathered on `/unde-am-jucat`: map, places by county, all dates by year |
| Purchase notices of the Maramureș project | link to the official page from that project |

The original menu is flat, so this one is flat too.

## Open placeholders

- Upcoming performances: none were announced on the official site on 22 December 2026.
- Office address and a phone number.
- Year of registration, board, annual reports.
- Form 230 for the next year and its deadline (the published one is filled in for 2024; the last announced deadline was 25 May 2026).

## Where official pages disagree

- "Teatru la firul ierbii" 2026: April–October in the title, March–October in the text. Both are named on the page.
- The same project: 26 performances in the text, 19 dates in the programme: 18 performances and one concert (the eight autumn school performances are not listed). Said on the page.
- Maramureș project: "10 comune" and 11 place names. Said on the page.
- 22 September 2025: the same hour at two schools. Said on the page.
- The school in Someș-Odorhei is written both "Vasile Lucaciu" and "Vasile Lucăcel"; the second is used.
- Places of the 2016 tour (Râșca, Săsăuș, Plesca, Galda de Jos, Valcău de Jos) come from the front page text, not from a dated programme.

## Choices

- Photos in which children can be recognised are left out; pupils' names in quotes became "Participantă la ateliere". House numbers of private hosts are left out.
- Projects written before they took place keep their original tense, with a short note above the text.
- The "9 comunități" count for the 2026 project was left out of the cards: the project page names more places than that.
- Facebook event links are kept, but the events were not opened.

## Useful for the next site

- Map without a map service: county borders from geoBoundaries simplified into one SVG in `public/`, places as circles from `content/globals/harta.json`. Coordinates come from one download of GeoNames `RO.zip` (CC BY, credited under the map); the public Nominatim service limits requests from a shared machine.
- When building many pages from one source, generate `content/` with a script and keep one table of typo fixes; check at the end that no fix is left unused.
- A map or a count of places built only from dated programmes misses the towns named only in the text of a project page. Read the texts too (seven towns were added in the check).
- Give each card its own short text. Cutting the first paragraph at a number of characters leaves sentences ending in "…".
- Local screenshots: answer requests for the linked photos from a local copy (Playwright `context.route`), so tests do not load the original site.
- `menu-test.mjs` expects dropdowns and reports a failure on a flat menu; test the phone list by hand there.
- The scratchpad is shared between the agents of a batch: work in a subfolder named after the site.
