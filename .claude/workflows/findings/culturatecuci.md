# culturatecuci

Prototype for Casa de Cultură a Municipiului Tecuci. Source: https://culturatecuci.ro/, read on 22 December 2026.
`robots.txt` allows all robots except in `/wp-admin/`. No notice of a move to another website.

## Name and structure

- The website uses "Casa de Cultură a Municipiului Tecuci"; posts and the regulation shorten it to "Casa de Cultură Tecuci".
- The regulation (annex 1 to Local Council decision 48 of 27 February 2025) keeps one institution and adds the holdings of the
  "Ștefan Petică" library and the building at str. Republicii 11 to its assets. The 2025 job notices name a library department.
- No page describes a reorganisation, so the prototype does not mention one.

## Original menu and where each item went

The original menu is flat, with seven items. Their labels (diacritics added) and order are kept.

| Original | Here |
| --- | --- |
| Festivaluri | `/festivaluri`. The page listed six festivals, so the item is now a dropdown: three have a page, three a section |
| Anunțuri | `/anunturi` |
| Concursuri – Angajări | `/concursuri-angajari`, documents grouped by competition |
| Tecuciul literar-artistic | `/tecuciul-literar-artistic`, issues 45–73 and 78–81 as PDF links |
| Transparența veniturilor | `/transparenta-veniturilor` |
| Regulamentul (ROF) | `/regulamentul`, summary and the PDF |
| Contact | `/contact`, the button at the end of the bar |
| Articole recente (home and sidebar) | Home and `/articole`; six articles have a page, the festival ones lead to the festival pages, the rest to the official site |
| Categorii (sidebar) | External links at the end of `/articole` |
| Video on the home page | Linked at the end of `/articole` |
| Privacy and cookie policies | External links in the footer |

`/activitati` is new. It gathers what issue 81 of the magazine says about summer 2026, plus the groups and the library.
It is linked from the home page and the footer, not from the menu, which already has seven items.
Two posts with preselection results are not listed here; the festivals archive link leads to them.
The 2019 and 2020 rules that the original festivals page links to are under „Ediții anterioare”.
For „Cântă de răsună lunca” the 2022 article is used.

## Official pages that differ

| Subject | Values | Used |
| --- | --- | --- |
| Phone | 0372.727.260 on the contact page; 0372.727.259 (secretariat) in the 2025–2026 posts; 0236 820449 on the 2025 regulation's letterhead | 727.259 as secretariat, 727.260 as the other number |
| Secretariat hours | 08:00–15:45 (September 2026); 8:30–15:30 (March 2026) | September 2026 |
| Cântă de răsună lunca | "național" on the festivals page; "interjudețean" in the 2022 post | "interjudețean" |
| Costache Conachi sections | Numbered the other way round in 2025 and 2026 | 2026 |

## Open placeholders

- Dates of future events and editions; results of the 2026 Costache Conachi festival
- Days the secretariat is open, public hours, audience hours
- Course timetable, fees and enrolment
- Library address, hours and reader registration
- Seats, equipment and rental prices of the halls
- Presentation of "Ritmuri pe portativ"; editions of "Cântă de răsună lunca" after 2022
- Magazine issues 74–77 and those before 45
- Organisation chart and staff; the current manager's declarations
- 16 documents marked „De completat: documentul” on `/concursuri-angajari` (8) and `/transparenta-veniturilor` (8)
- The logo as a vector file, and a photo of the building

## For the next site

- `nb()` in `src/components/site/ui.tsx` keeps „2–3 septembrie”, „Str. 1 Decembrie”, „nr. 62” and „1.000 lei” on one line. Useful on any Romanian site.
- `crawl.mjs` does not open external links. Request each linked document once (one per second) before publishing.
- Check that registration texts say when the deadline has passed.
- The newer logo exists only inside posters and photos. Its petals were redrawn by hand and the white signs traced from the
  largest photo with `potrace`. They hold at header size only; large uses need the original file.
- Seven long labels need 1240 px, so the breakpoint in this copy of `site-menu.css` is 1240 px instead of 1024 px.
- A page with a slash in its slug lives in `content/pages/<a>--<b>.json` and is served by `src/app/festivaluri/[slug]`.
- Overpass answers 406 to curl's default client name. A plain generic name works, and it needs retries with pauses when busy.
- The map is `public/harta.svg` (OpenStreetMap); the names are drawn over it in `src/blocks/site/Visit.tsx`, larger on phones.
