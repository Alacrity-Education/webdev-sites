# scoaladeartecluj

Școala Populară de Arte „Tudor Jarda” Cluj-Napoca, under Consiliul Județean Cluj. Source read on 22 December 2026:
https://www.scoaladearte.ro/ (`robots.txt` allows the public pages). Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Top strip: Revista ARTE | Școala de Arte ▸ `/revista-arte` |
| Top strip: ORAR | Școala de Arte ▸ `/an-educational#orar` (to be filled in) |
| Top strip: CASERIE ONLINE | Înscriere ▸ Taxe și plată, `/inscriere#taxe` and `#plata` (to be filled in) |
| Top strip: CONCURS – Posturi vacante | Informații publice ▸ `/informatii-publice#posturi` |
| Top strip: PARTENERI | Școala de Arte ▸ `/parteneri` |
| Top strip: OLD SITE | Not carried over |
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

## Questions for the school (placeholders on the pages)

- When are the next enrolment session and aptitude test, and the enrolment for asistență artistică in semester II?
- What are the course timetable, the minimum ages and the hours per week?
- What are the address of the online cashier, the opening hours of the secretariat and cashier, and the public transport?
- What is the school's WhatsApp number?
- Can the school send the syllabus for caval and fluier, violă, and a two-year syllabus for inițiere fanfară?
- Who teaches contrabas, violă, violoncel, jazz, inițiere corală, inițiere fanfară, dans clasic, dans modern, dans de societate and instructor coregraf?
- What does the aptitude test ask for at retorică and inițiere corală?
- What are the events in 2027 and the budgets for 2025 and 2026, and which ISO certificate is in force?
- Can the school send portraits for three members of staff?
- How many years do Dans clasic and Inițiere fanfară last, and what is the fee of asistență artistică?

## Sources used

- The 2026–2027 enrolment regulation (August 2026), everywhere.
- Phone: 0364 736 694 (regulation, 2026–2027 structure, December press releases).
- E-mail: scoaladeartecluj@yahoo.com, as in the recent documents.

## Images

- Most photos are from Revista ARTE nr. 20 (PDF, linked in each record's `source`): converted from CMYK, resized, some cropped.
- Linked from the official site: four course photos, the magazine cover, the staff portraits.
- `public/poarta.svg` is the drawing of the school's logo, traced with `potrace`; it is the logo here, the 404 drawing and the frame for a missing portrait.
- Concert posters and press releases list performers by name: they are summarised without names and linked.

## For the next site

- Look inside the organisation's own magazine or brochure PDFs. This one holds photos of the building and halls, and its history. `pdfimages -list` shows the sizes; `pdfimages -png` converts CMYK photos correctly, `-j` does not.
- Read the press releases too: hour, place, free entry, opening hours of an exhibition. The hours of the winter exhibition are in the release about a later event.
- Some WordPress PDF viewers put the file's address in the link as base64 (`tnc_pvfw=`).
- The IBAN really ends in XXXX: the control digits are right.
- `src/site/Events.tsx`: an exhibition with its own opening periods, "open now" and "ended" worked out in Romanian time.
- `SiteMenu` with two sub-groups: `.sm-panel:has(.sm-group)` as a three-column grid. Give each sub-group its `grid-column`, or the grid puts them before the group's own links.
