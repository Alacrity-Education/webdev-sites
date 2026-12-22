# frpsc (Federația Română de Pescuit Sportiv)

Source: https://frpsc.ro/ (WordPress, Romanian only). robots.txt closes only `/wp-admin/`, no crawl delay. No terms page.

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
Left out: Galerie foto (no pictures), Uncategorized, recent comments, two advertisements.

## Content files of this site

- `content/competitions/<year>.json`: the calendar, one file per year. Add a year here and it appears in the list and filters. The home page shows the year set in `lastCompetitions`.
- `content/registers/01-cluburi-2021.json`: 374 structures from the federation's spreadsheet of 20 October 2021, without street addresses. Diacritics were added to common words and town names.
- `src/blocks/RenderBlocks.tsx` lists the blocks. The site does not use Tailwind.
- `public/sigla.webp` is cut out of the letterhead of the March 2025 decision.

## Open placeholders

Calendars for 2023 to 2027; results for 2022 and 2024 to 2026; current members; current leadership after the assembly of 26 April 2025; next referee course and its fee; validity of the 2015 base certificates and the approved criteria; current affiliation fee and deadline; licence exam date and fees; visas for 2027; international affiliation; opening hours.

## Where official pages differ

- Bank account: BCR (5 January 2026) is used; older pages have a Raiffeisen account.
- Licence booklet: 3 lei in 2019, 2,5 lei in 2020. The newer is used, both are mentioned.
- First carp semifinal 2022: 4–7 July in the calendar, 3–7 July in the programme. The programme explains it: arrival on the 3rd, start on the 4th.
- Names: "Ciușdic Ioan" (May 2023) is used rather than "Ciusdic Ion"; "Monica Aurelia Matias" (January 2023) rather than "Monia".
- Arrears deadline: the announcement of January 2026 says "12 ianuarie 2016"; quoted and marked.
- The affiliation page links a form for founding members; the form for associate members, from December 2016, is linked instead.
- Affiliation file: the form of December 2016 and art. 2 of the regulation changed on 16 March 2026 ask for different documents, and the statute and the regulation name different bodies for provisional approval. `/afiliere` shows both.
- Championship for predators from the shore, 10–12 September 2021: postponed to October by the announcement of 9 September 2021. The new date was not published.
- Landline and fax come from the contact page changed in September 2015; the letterhead of March 2025 has only the mobile number.

## For the next site

- WordPress: `/wp-json/wp/v2/posts?per_page=100&page=N` gives every post with its edit date in a few requests.
- `SiteMenu` with seven long labels needs 1280 px for the bar: change both media queries.
- `.steps li` is a flex row: wrap its text in one element, or bold words and links become separate columns.
