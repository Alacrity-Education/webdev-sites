# culturateleorman

Centrul Județean pentru Conservarea și Promovarea Culturii Tradiționale Teleorman, Alexandria.
Official site: https://www.culturateleorman.ro/ (Romanian only). Facts checked on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/`, through the logo |
| Prezentare > Prezentare Generala | `/prezentare`, first in the group (on the official site it is the home page) |
| Prezentare > Declaratie de avere, Declaratie de interese | one entry, `/informatii-publice#declaratii`, with links to both official pages |
| Ansamblul Burnasul | `/ansamblul-burnasul` |
| Scoala Populara | `/scoala-populara` |
| Cercetare | `/cercetare` |
| Anunturi | group; `/anunturi` lists all of 2026 |
| – Achizitii publice, Diverse | sections of `/anunturi`, with links to the earlier years |
| – Informatii publice | `/informatii-publice` |
| Evenimente | group; `/evenimente` is the calendar |
| Revista Caligraf > Anul 2026 … 2023 | sections of `/revista-caligraf`, every issue linked |
| Revista Caligraf > Anul 2022 … 2017 | one entry, `#anii-2017-2022`, with a link for each year |
| GDPR (two pages) | external links inside Prezentare, to keep seven groups |
| Contact | `/contact`, the one button |
| Home sidebar „Proiectele noastre” (Pe Deal la Teleormănel, Pop Fest, Marin Preda) | one page each, in the Evenimente group, plus „Zaharia Stancu” and „Iată, vin colindătorii” |
| Home sidebar „Legaturi externe” | `/prezentare` |

## Open placeholders

- Public opening hours of the centre and of the school's office
- School: enrolment period, fees, timetable, teachers (last admission notice 2022-2023, last published fees 2018); whether Trupa Arhaic and „Scenik” still perform
- The 2027 calendar; dates of the next festival editions; 2026 winners of Pe Deal la Teleormănel and Teleorman Pop Fest
- Ensemble: shows, leaders of the groups, how to invite it, how to join the juniors
- Costume collection: origin, age, number, how to see it; research from 2025 and 2026
- „Marin Preda”: whether it goes on after the 18th edition (2023), and the 2023 winners
- Declarations of assets and interests of the current management; 2026 budget; 2025 activity report; public-information officer
- The founding year of the centre
- Caligraf: where to get it in print, subscriptions, address for authors

## Where official pages disagree

- Name: „pentru Conservarea și Promovarea” (logo, regulation, 2026 documents) and „de Conservare și Promovare a” (site title). The first is used.
- Pe Deal la Teleormănel and Teleorman Pop Fest: 47th edition on the general pages, 55th in the 2026 rules. 55 is used.
- Pop Fest: „Alexandria Pop Fest” from 2016, „Teleorman Pop Fest” now.
- „Zaharia Stancu”: „1983-2004, 11 editions” on the home page, XII in 2024 and XIII in 2026. XIII is used.
- „Iată, vin colindătorii” 2026: the notice title says 10, 11 and 24 December, the signed invitation 11, 12 and 24 December.
  The invitation is used and the page says so. The edition is VI in 2022, VII in 2023, VIII in 2024, XI in 2025, X in 2026. X fits the sequence and is used.
- „Marin Preda”: the general page counts 15 editions up to 2016, but notices cover the 16th (2018), 17th (2020) and 18th (2023).
  The rules set the 2016 finals for 22-23 September; the report says 13 October, which is used.
- School: the general page has no dates. Course lengths and the age limit come from the 2022-2023 admission notice.
- „Zilele” and shows known only from procurement notices are listed as announced; `/evenimente` says where the dates come from.

## Notes for the next site

- Search the post archive for each topic (`/wp-json/wp/v2/posts?search=...&orderby=date`): the pages in the menu stop at 2016,
  while newer admission notices and festival reports are only posts. A rule book gives planned dates; look for the report of what took place.
- The motif is the twisted rope on the carved post in the logo: `public/sfoara*.svg`, used as a CSS mask so it takes the text colour.
- The logo is traced with `potrace` from the published 1024 px picture, without the text.
- Photos are linked, except three changed copies: two resized (about 1 MB each) and the magazine cover, rendered from the PDF.
- The school page has no photo: the published ones show children.
- `/wp-json/wp/v2/posts?per_page=60&_fields=date,link,title` gives titles, dates and addresses in one request on WordPress sites.
- With seven entries and a button the bar needs a tighter variant between 1240 and 1366 px.
