# traditiigorj: Centrul Județean pentru Conservarea și Promovarea Culturii Tradiționale Gorj

Source: https://traditiigorj.ro (Romanian only; robots.txt closes only `/site-admin/`). Checked on 22 December 2026.
Active: two job notices from 15 December 2026, GORJFEST on 10–13 December 2026.

## Original menu and where each item went

The original has a flat menu of six items; "Informații publice" is a page that leads to four others.

| Original | Here |
| --- | --- |
| Acasă | `/`; its presentation and duties moved to `/prezentare`, its project cards to `/proiecte` |
| Organizare | group: `/organizare` (staff), `/prezentare`, `/publicatii` |
| Istoric | `/istoric`: timeline of the centre, then the full text about culture in Gorj |
| (project cards on the front page) | group Proiecte: `/proiecte#internationale`, `/proiecte#nationale` |
| Regulamente festivaluri | `/regulamente-festivaluri` |
| Informații publice: Buletin informativ, Anunțuri angajare, Legislație, Bibliotecă virtuală | group: `/informatii-publice` (documents, `#buletin-informativ`, `#biblioteca-virtuala`), `/anunturi-angajare`, `/legislatie` |
| Agenda culturală | `/agenda-culturala` |
| (footer) | `/contact`, the highlighted button |

Documents are links to the files on the official site.

## Open placeholders

- Agenda for 2026 and 2027; no future event is published.
- GORJFEST 2026: selected works, jury, winners, photos. Rules of the other festivals.
- „Vatra”, „Bucătăria tradițională românească”, „Arta culinară încotro?”: descriptions and latest editions. Recent photos of all projects.
- Publications: list of titles, covers, recent issues, prices, current address of the electronic magazine „Proverbum” (named in the 2025 regulations). Virtual library.
- Certificates of authenticity and archive: how to apply.
- Visiting hours of the „Florin Isuf” hall, audience hours, official social media pages.
- Years of Ion Cepoi as manager and the start date of the present manager.

## Where official pages disagree

- Address: the footer and the 2026 notices say Strada Eroilor 15–17, the 2025 regulations say no. 15, the letterhead says Calea Eroilor. Strada Eroilor 15–17 is used. The postcode and fiscal code are from the letterhead.
- GORJFEST: the 2026 rules say edition XXXVIII, the 2025 programme says 36, the 2020 logo says XXXI. The 2026 rules are used.
- The „Ion Cănăvoiu” festival is called national on the front page and international in the 2025 agenda. The agenda is used.
- „Bursa Brâncuși” is under September in the 2025 agenda with a date in May, so it is shown without a date.
- Department names differ between the staff page and the December 2026 notices. The staff page is used for people, the notices for the jobs.
- The front page counts 57 years; the site says "din 1968", which does not go stale.
- Two legal acts are named after the document itself: Ordinul 3.220/2024 and Ordinul 2.799/2015.

## Useful for the next site

- `/agenda-culturala` is typed from a 23-page scanned decision (`content/globals/agenda.json`, 94 dated events where the centre is organiser or partner; the two without a usable date are named under the list). A second reading of the scan with `tesseract` at 200 dpi confirmed the dates. `AgendaList` in `src/site/Live.tsx` groups them by month and filters without regard to case or diacritics.
- Letterheads in public PDFs give the real brand colour, postcode and fiscal code when the website has none.
- A poster can be used when it is cropped above the contact box; read the whole picture for mobile numbers first.
- A black-and-white logo traced from the 3000 px file gave the header logo, the page-header drawing (its left half) and the icon.
- `Status` in `Live.tsx` changes "open" to "ended" by itself after the deadline in the page data.
- Always use an unusual port for `serve.mjs` and check the title: a common one belonged to another site's server.
