# palatulcopiilorcraiova

Source: https://palatulcopiilorcraiova.ro, read December 2026. `/robots.txt` answers 404, so there are no restrictions.
Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | logo, `/` |
| Despre noi (prezentare, viziune, spații, descrierea cercurilor) | `/despre-noi` with anchors; each circle's description is on `/cercuri/<cerc>` |
| Palatul Copiilor (cercuri pe domenii) | `/cercuri`, the finder, and 31 circle pages, grouped by the same five domains |
| Cluburile Copiilor (6 localități, cu cercurile lor) | `/cluburi` and one page per club, with an anchor for each circle |
| Înscriere | `/inscriere`, the highlighted button |
| ERASMUS+ | `/erasmus`, one section per project; archives link to the official page |
| Avizier: anunțuri, activități, părinți | `/avizier` |
| Avizier: orar | `/orar`, all 520 groups by place and day |
| Avizier: concursuri | `/concursuri` |
| Avizier: publicații | `/publicatii` |
| Avizier: cadre didactice, management | `/despre-noi#cadre`, `/despre-noi#conducere` |
| Avizier: regulamente, buget, deplasări, probe practice | `/informatii-publice` |
| Informații de interes public | `/informatii-publice`: newest documents, then the official archive page |
| Contact | `/contact` |

Circles in the old menu that are not in the 2026–2027 offer have no page. The offer PDF decides. `/cercuri` names the two at
Craiova (Fizică aplicată – robotică, Machete) and links to the official page of the second one and to the 2024–2025 descriptions.
Not carried over: Harta parteneriatelor, Elevi, Perfecționare, Navomodele, and the clubs'
former circles (Judo, Radioclub, Karting and others).

## Open placeholders (marked "De completat" on the pages)

- secretariat hours
- enrolment calendar for 2026–2027, and whether enrolment is possible during the year
- addresses and phone numbers of the six clubs
- a photograph of the building
- timetables: Karting and Etnografie (Craiova), Matematică (Segarcea), Informatică (Poiana Mare), both circles at Băilești, Jocuri logice, Electrotehnică and Etnografie (Filiași)
- descriptions: English (Segarcea), European studies (Filiași), folk music (Băilești); minimum age: folk music (Băilești), logic games (Filiași)
- current organisation chart
- holiday programme, 2027 calendar of the contest "Basmele Reginei Maria"

## Where official pages differ, and what is used

- Minimum ages: the youngest group in the 2026–2027 timetable, when it differs from the 2024–2025 description; the page shows both.
- Secretariat hours and enrolment periods are known only for 2024–2025, and are shown with that year next to the placeholder.
- E-mail: the address on the contact page.
- Third school module: printed with the year 2026 in the regulation, read as January 2027.
- Izmir mobility 2024: 10–14 June, from the project text.

## For the next site

- Timetables in PDF: transcribe them to one JSON list (place, day, start, end, age, level, room, teacher), then check in code: every time string of the PDF appears, no teacher overlaps, every circle of the offer exists. The finder, the circle pages, the clubs and the day view then share one source.
- A finder by age, day and place on the first screen works without a server: a GET form to a static page that reads the address.
- A logo that is a collage makes a good first screen as a transparent cut-out on a flat colour. No photographs of children are needed.
- Two groups with more than 25 links: raise the breakpoint in `site-menu.css` (three places) and set `columns: 3` on `.sm-panel:has(.sm-group)`. `menu-test.mjs` accepts the button at 1024.
- Set the menu buttons' `min-height` to the height of the bar, so that panels start at its lower edge.
- `position: sticky` headers and `scripts/webdev build`: `serve.mjs` stops when `out/` is replaced. Restart it after each build.
- `contrast.mjs` takes the origin, not the address of a page. `overflow-wrap: anywhere` on `main` stops long e-mail addresses from widening phones.

## Source of the attendance rules

The first 10 days and the three absences in a row are in the notes at the end of the 2026–2027 application form
(`cerere-inscriere-Palat-si-structuri-2026-2027.pdf`), not in the ROF or ROI. The 2025–2026 form had a different absence rule.
