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

## Questions for the centre

- Public opening hours of the centre and of the school's office?
- School: enrolment period, fees, timetable, teachers? Do Trupa Arhaic and „Scenik” perform now?
- The 2027 calendar; dates of the next festival editions; 2026 winners of Pe Deal la Teleormănel and Teleorman Pop Fest?
- Ensemble: shows, leaders of the groups, how to invite it, how to join the juniors?
- Costume collection: origin, age, number, how to see it; research from 2025 and 2026?
- „Marin Preda”: the next edition, and the 2023 winners?
- Declarations of assets and interests of the current management; 2026 budget; 2025 activity report; public-information officer?
- The founding year of the centre?
- Caligraf: where to get it in print, subscriptions, address for authors?
- Which name is right: „pentru Conservarea și Promovarea” or „de Conservare și Promovare a”? The first is used.
- Pe Deal la Teleormănel and Teleorman Pop Fest: 47th or 55th edition? 55 is used.
- Pop Fest: is the name „Teleorman Pop Fest” now?
- „Zaharia Stancu”: which edition is it? XIII is used.
- „Iată, vin colindătorii” 2026: 11, 12 and 24 December? The signed invitation is used and the page says so. Is it edition X? X is used.
- „Marin Preda”: were the 2016 finals on 13 October? 13 October is used.
- School: are the course lengths and age limit of the 2022-2023 admission notice current? They are used.

„Zilele” and shows from procurement notices are listed as announced; `/evenimente` says where the dates come from.

## Notes for the next site

- Search the post archive for each topic (`/wp-json/wp/v2/posts?search=...&orderby=date`): admission notices and festival reports are posts too.
  A rule book gives planned dates; look for the report of what took place.
- The motif is the twisted rope on the carved post in the logo: `public/sfoara*.svg`, used as a CSS mask so it takes the text colour.
- The logo is traced with `potrace` from the published 1024 px picture, without the text.
- Photos are linked, except three changed copies: two resized (about 1 MB each) and the magazine cover, rendered from the PDF.
- The school page has no photo: the published ones show children.
- `/wp-json/wp/v2/posts?per_page=60&_fields=date,link,title` gives titles, dates and addresses in one request on WordPress sites.
- With seven entries and a button the bar needs a tighter variant between 1240 and 1366 px.
