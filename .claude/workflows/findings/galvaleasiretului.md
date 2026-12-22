# galvaleasiretului: Asociația GAL Valea Siretului de Sus

Official site: https://home.valeasiretuluidesus.ro. Read in December 2026, at most one request per second.
Language: Romanian only, like the original. Active in 2024–2026: notices up to 21 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre GAL: Despre LEADER, Fișa teritoriului, Misiune, Asociația, Membrii, Crearea și funcționarea GAL-ului, Echipa | Same group. Asociația and Membrii share `/asociatia`; Echipa is a part of `/functionarea-gal` |
| LEADER 2023-2027: SDL, decizie de autorizare, sesiuni, calendar, rapoarte, proiecte | "Strategie și sesiuni" |
| LEADER 2023-2027: Intervenții GAL (VSS 1–6, each with fișa, ghid, anexe) | "Intervenții GAL": one page per intervention, with guide, annexes and calls on it |
| LEADER 2023-2027: Finanțare FSE+ (informații generale, VSS 7) | "Finanțare prin FSE+": `/fse` and `/interventii/vss-7` |
| LEADER 2023-2027: activități, noutăți, planuri de informare, documente, proceduri, achiziții | "Activitate și documente" |
| SDL 2014-2020: SDL, măsuri, finanțare, evaluare, achiziții, galerie | Same group, four pages. Measure sheets, guides and annexes link to the official pages |
| Arhivă site: finanțare, măsuri, rapoarte, planuri, microregiune, noutăți, comunicate (also "Blog") | `/arhiva`, one section per item, linking to the official pages |
| Contactați-ne: contact, linkuri utile | Same group |

The highlighted button is "Sesiuni active".

Not separate entries here: Istoric, Solicită consultanță, Rapoarte de contestații (arhivă), Galerie foto (arhivă), Anexe 01/2A. Proiecte finalizate is a placeholder on `/proiecte`.
The intervention pages link to the official "Ghid" and "Anexe" pages, not to the VSS title pages.

## Placeholders still open

- Current organigram, members of the Consiliul Director, duties of each expert.
- Opening and closing dates of the VSS 7 call.
- Schedule of the animation meetings for the next quarter.
- List and photos of finished 2023–2027 projects.
- Recent photos of meetings, projects and the office.
- Town hall website addresses for Bălușeni, Cristești, Liteni and Răchiți. The known address for Bălușeni did not open on 22 December 2026.
- The next calls for VSS 2, VSS 5 and VSS 6 are in the calendar, without a notice yet.

## Official documents that differ, and what is shown

| Fact | Shown | Also found |
| --- | --- | --- |
| Population and area | 65.644, 926 km² (strategy, July 2025) | 66.282, 923,44 km²; 52.868 on the 2012 pages |
| Members | 58 (strategy, July 2025) | 61 on the members page |
| VSS 3, maximum per project | 30.000 euro (call notice, December 2026) | 60.000 euro in the strategy and in the guide |
| Hours | 9–15, public 9–13 (July 2026) | 8–16 |
| E-mail | office@ on the organisation's own domain (official footer) | the official footer also prints a gmail.ro address; the VSS 7 guide and invitation of December 2026 use the same name at gmail.com and call it the only channel for project sheets. `/fse` and `/interventii/vss-7` print that address with the guide's name and date |
| Address | Centrul Cultural Mihai Eminescu, Vorona | Str. Principală nr. 380, in the VSS 7 guide |
| Projects 2014–2020 | 42 (table) | 43 in the text; the stated total value is not the sum of the rows, so no total is shown |
| President | not named; Voicu Murariu appears as legal representative (July 2026) | another person signs as president of the board in spring 2026 |

## How it is built

- `content/interventions`, `content/calls`, `content/news`: own collections, read by `src/components/gal/content.ts`. Pages are lists of blocks from `src/blocks/gal/`.
- A call's state (announced, open, ended) is worked out in the browser, in Romanian time: calls open at 9.00 on the first day and close at 23.59 on the last. Update `CHECKED` in `content.ts` when the content is compared again.
- `src/components/gal/territory.ts`: borders of the 14 localities and the Siret from OpenStreetMap. Overpass needs a descriptive client name; searching by name and area worked, by SIRUTA code did not. Keep the credit line.
- Photos are linked from the official site. Only the opening photo has resized copies here.

## For the next GAL site

- The list beside a page shows only its own part of a large menu group. With more than 20 links in one group, the whole list is too long.
- `CallState` shows nothing before the browser takes over, so the static page never carries a wrong state.
