# scoaladeartecluj

Școala Populară de Arte „Tudor Jarda” Cluj-Napoca, under Consiliul Județean Cluj. Source read on 22 December 2026:
https://www.scoaladearte.ro/ (`robots.txt` allows everything except `/wp-admin/`). Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Top strip: Revista ARTE | Școala de Arte ▸ `/revista-arte` |
| Top strip: ORAR | Școala de Arte ▸ `/an-educational#orar` (placeholder) |
| Top strip: CASERIE ONLINE | Înscriere ▸ Taxe și plată, `/inscriere#taxe` and `#plata` (placeholder) |
| Top strip: CONCURS – Posturi vacante | Informații publice ▸ `/informatii-publice#posturi` |
| Top strip: PARTENERI | Școala de Arte ▸ `/parteneri` |
| Top strip: OLD SITE | Not carried over: it is the previous version of the site, on another domain |
| ȘCOALA DE ARTE | `/`, and `/despre` for the history |
| ▸ Structură an educațional | `/an-educational` |
| ▸ Examene – programări ▸ 7 items | `/examene`, one row each, linked to the official page. 6 are in the menu; Ani intermediari 2021–2022 is only on the page |
| ▸ Examene – rezultate ▸ 5 items | `/examene`, one row each, linked to the official page |
| ▸ Echipa | `/echipa` |
| ÎNSCRIERE ȘI REÎNSCRIERE ▸ Regulament | `/inscriere` |
| ▸ Contracte de studii, Listă documente utile | `/documente#contracte`, `/documente` |
| ▸ Asistență artistică | `/asistenta-artistica` |
| PROGRAMĂ CURSURI | `/cursuri`, and one page per course. Two syllabi outside the 2026–2027 offer (dans contemporan, instructor coregraf în dans modern) are linked under "Alte programe" |
| EVENIMENTE | `/evenimente`; the archive is linked |
| INFORMAȚII PUBLICE ▸ 11 items | `/informatii-publice`, one section each, documents linked |
| CONTACT | `/contact` |

## Placeholders on the pages

- Next enrolment session and aptitude test date; enrolment for asistență artistică in semester II.
- Course timetable, minimum ages, hours per week where the syllabus gives none.
- Address of the online cashier, opening hours of the secretariat and cashier, public transport.
- The school's WhatsApp number: the official site has a chat button with a mobile number, left out until the school confirms it is not a personal one.
- Syllabus for caval and fluier, violă, and a two-year syllabus for inițiere fanfară.
- Teacher for contrabas, violă, violoncel, jazz, inițiere corală, inițiere fanfară, dans clasic, dans modern, dans de societate and instructor coregraf.
- What the aptitude test asks for at retorică and inițiere corală.
- Events in 2027; budgets for 2025 and 2026; an ISO certificate valid today (the published one ran until 28.11.2022).
- Photos for three people: one has none, one file carries another name, one shows two people.

## Where official pages differ

The 2026–2027 enrolment regulation (August 2026) is used everywhere.

- Dans clasic: 5 years in the regulation and syllabus, 2 on the home page, whose list is for 2024–2025. Inițiere fanfară: 2 years in the regulation, 3 in the syllabus and on the home page.
- Asistență artistică: one semester, 650 lei for every course in the regulation; the home page has two other values.
- Phone: 0364 736 694 (regulation, 2026–2027 structure, December press releases). Some November and December 2026 releases still print 0264 592 576.
- E-mail: scoaladeartecluj@yahoo.com is the one in every recent document.
- Fees and rules on the terms page are from an earlier year and are not used.

## Images

- Most photos are from Revista ARTE nr. 20 (PDF, linked in each record's `source`): converted from CMYK, resized, some cropped.
- Linked from the official site: four course photos, the magazine cover, the staff portraits.
- `public/poarta.svg` is the drawing of the school's logo, traced with `potrace`; it is the logo here, the 404 drawing and the frame for a missing portrait.
- Concert posters and press releases list performers by name: they are summarised without names and linked.

## For the next site

- Look inside the organisation's own magazine or brochure PDFs. This one had the only photos of the building and halls, and its history. `pdfimages -list` shows the sizes; `pdfimages -png` converts CMYK photos correctly, `-j` does not.
- Press releases often have what the event page lacks: hour, place, free entry, opening hours of an exhibition. The hours of the winter exhibition are in the release about a later event.
- Some WordPress PDF viewers put the file's address in the link as base64 (`tnc_pvfw=`).
- The IBAN really ends in XXXX: the control digits are right.
- `src/site/Events.tsx`: an exhibition with its own opening periods, "open now" and "ended" worked out in Romanian time.
- `SiteMenu` with two sub-groups: `.sm-panel:has(.sm-group)` as a three-column grid. Give each sub-group its `grid-column`, or the grid puts them before the group's own links.
