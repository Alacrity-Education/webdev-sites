# clubulcopiilorlugoj: Clubul Copiilor Lugoj

Official website: http://clubulcopiilorlugoj.ro, which leads to https://clubulcopiilorlugo.wixsite.com/cclugoj (Romanian only). Read on 22 December 2026. Its `robots.txt` allows everyone, with no crawl delay.

Activity: the club's own SmartLab page describes a project that ran from December 2023 to January 2025.

## Original menu and where each item went

| Original item | Here |
| --- | --- |
| ACASA | `/` |
| ACASA: SmartLab banner | card on `/`, page `/smartlab` |
| ACASA: three PDF documents | `/despre-noi#documente`, with a link to the official first page, where they open |
| ISTORIC | `/istoric`, as a timeline |
| CERCURI | `/cercuri`, first in the dropdown as "Toate cercurile" |
| CERCURI: 11 circles | `/cercuri#<circle>`, same order, same names with diacritics |
| NOUTATI | `/noutati` |
| DESPRE NOI | `/despre-noi`, written from the last part of the official Istoric page |
| CONTACT | `/contact`; the form is shown but switched off; the map is a link |
| SmartLab | `/smartlab`, typed in from the poster |

## Open placeholders

- Description, teacher and timetable of ten circles; teacher and timetable for Meteorologie și ecoturism.
- Enrolment period and steps, ages, cost if any.
- Opening hours for the public.
- Names of the director and teachers; the number of staff (16) has no date on the official site.
- News for 2026-2027; dates and rules of the three national contests.
- Results and photos of the SmartLab.
- Photos: see below.

## Choices

- Address: nr. 5 is the current one. Nr. 7 is the historical building and appears only in the timeline.
- 1980 as the year of the second name comes from the current Istoric page; an older version of the club's website gives 1975. The current page is followed.
- The official text about circles also names volei, which is not in the menu. The menu is followed.
- Each circle without a description carries one line from the club's own history, when there is one.
- The European Youth Portal lists the club with a hosting quality label valid until 31 December 2027. It is not on the club's own pages, so it is not on the site.

## Photos: a decision is needed

`https://static.wixstatic.com/robots.txt` (the host of the photos) and the same address on `filesusr.com` (the PDFs) answer 403. The rule in `AGENTS.md` leaves such cases to Alex, so no file was downloaded or linked from those hosts. The poster, the badge and the courtyard were seen only as part of the official pages opened in a browser. The first screen uses a drawing of the courtyard instead.

If linking is approved, the photo of the building, without people, is `https://static.wixstatic.com/media/a45b1f_208914dba74d40f98601f05a3a4b5aa6~mv2.jpg` (2048×1536, file size not checked).

## Where things are

| To change | Edit |
| --- | --- |
| A circle | `content/cercuri.json`; its drawing is in `src/site/Pictograma.tsx` |
| Page text | `content/pages/<slug>.json`; blocks in `src/blocks/blocuri.tsx` |
| Menu and footer | `content/globals/header.json`, `footer.json` |
| Colours, type | `src/app/globals.css` (plain CSS) |

`public/sigla.svg` is the club's badge redrawn as vectors. `public/curtea.svg` is the courtyard; it is 3200 wide, so wide screens show more of it instead of a larger picture.

## For the next site

- With no usable photo, a flat drawing of the organisation's real building works well as the first screen. Let the sky be the page background, so the title sits in the same picture.
- Text on a circle in an SVG used through `<img>` cannot use the page's font. Convert it to outlines with fontTools.
- A long logo text and "Meniu" do not fit side by side at 320 px without a smaller logo. The menu test covers 375 px and up.

## Fixes after the independent check, 22 December 2026

- `/istoric` names the current Istoric page as the source of 1980 and asks the club to confirm the year. The older version of the website that gives 1975 could not be found again (the domain redirects to the current site, the Internet Archive was offline), so 1975 is not printed on the page.
- The home page says that the 1953 figures come from the club's published history.
