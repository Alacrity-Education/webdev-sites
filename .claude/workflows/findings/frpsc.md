# frpsc (Federația Română de Pescuit Sportiv)

Source: https://frpsc.ro/ (WordPress, Romanian only). robots.txt allows the pages used.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre FRPS (group: Statute si regulamente, Conducerea FRPS, Membri, Legislatie) | Same group, plus "Despre federație" and "Contact" (a sidebar category) |
| CURSURI ARBITRAJ | `/cursuri-arbitraj` |
| Stiri si evenimente | `/stiri-si-evenimente`, 2021 onwards; the archive is linked |
| Calendar competitional | Group: calendar by year, results, disciplines; sidebar categories "Loturi naționale" and "Turnee internaționale" as external links |
| BAZA NAȚIONALĂ DE DATE | Group: searchable club list, approved bases; athletes, referees and the national strategy as external links |
| ANUNȚURI CLUBURI | Group: announcements, licences, affiliation, organisers |
| Forum | External link |

Sidebar: Comisii si colegii is on `/conducerea-frps#comisii`; Crap, Stationar, Feminin and the other disciplines are filters in the calendar and `/probe-sportive`.
Left out: Galerie foto, Uncategorized, recent comments, two advertisements.

## Content files of this site

- `content/competitions/<year>.json`: the calendar, one file per year. Add a year here and it appears in the list and filters. The home page shows the year set in `lastCompetitions`.
- `content/registers/01-cluburi-2021.json`: 374 structures from the federation's spreadsheet of 20 October 2021, without street addresses. Diacritics were added to common words and town names.
- `src/blocks/RenderBlocks.tsx` lists the blocks. The site does not use Tailwind.
- `public/sigla.webp` is cut out of the letterhead of the March 2025 decision.

## Questions for the federation

Calendars for 2023 to 2027; results for 2022 and 2024 to 2026; current members; current leadership after the assembly of 26 April 2025; next referee course and its fee; validity of the 2015 base certificates and the approved criteria; current affiliation fee and deadline; licence exam date and fees; visas for 2027; international affiliation; opening hours?

- Which bank account applies? BCR (5 January 2026) is used.
- Is the licence booklet 3 lei or 2,5 lei? 2,5 lei is used, both are mentioned.
- First carp semifinal 2022: the calendar gives 4–7 July, the programme 3–7 July, with arrival on the 3rd and start on the 4th.
- Are the names "Ciușdic Ioan" and "Monica Aurelia Matias" right? They are used.
- Which is the arrears deadline of the announcement of January 2026? It is quoted and marked.
- Which form applies for affiliation? The one for associate members, from December 2016, is linked.
- Affiliation file: which documents are needed, and which body gives provisional approval? `/afiliere` shows both versions.
- When was the 2021 championship for predators from the shore held, after its postponement to October?
- Are the landline and fax of the contact page in use?

## For the next site

- WordPress: `/wp-json/wp/v2/posts?per_page=100&page=N` gives every post with its edit date in a few requests.
- `SiteMenu` with seven long labels needs 1280 px for the bar: change both media queries.
- `.steps li` is a flex row: wrap its text in one element, or bold words and links become separate columns.
