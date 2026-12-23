# traditiigorj: Centrul Județean pentru Conservarea și Promovarea Culturii Tradiționale Gorj

Source: https://traditiigorj.ro (Romanian only; robots.txt allows the public pages). Checked on 22 December 2026.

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

## Questions for the centre

- What is the agenda for 2026 and 2027?
- GORJFEST 2026: which works were selected, who was on the jury, who won, and can the centre send photos and the rules of the other festivals?
- How should „Vatra”, „Bucătăria tradițională românească” and „Arta culinară încotro?” be described, with their latest editions and photos of all projects?
- Publications: which titles, covers, recent issues and prices, and what is the address of the electronic magazine „Proverbum”? Is there a virtual library?
- How does one apply for certificates of authenticity and for the archive?
- What are the visiting hours of the „Florin Isuf” hall, the audience hours and the official social media pages?
- In which years was Ion Cepoi manager, and since when is the present manager in office?

## Sources used

- Address: Strada Eroilor 15–17, from the footer and the 2026 notices. The postcode and fiscal code are from the letterhead.
- GORJFEST: the 2026 rules.
- The „Ion Cănăvoiu” festival: as in the 2025 agenda.
- „Bursa Brâncuși” is shown without a date.
- Departments: the staff page is used for people, the December 2026 notices for the jobs.
- The site says "din 1968".
- Ordinul 3.220/2024 and Ordinul 2.799/2015 are named after the documents themselves.

## Useful for the next site

- `/agenda-culturala` is typed from a 23-page scanned decision (`content/globals/agenda.json`, 94 dated events where the centre is organiser or partner; the two without a usable date are named under the list). A second reading of the scan with `tesseract` at 200 dpi confirmed the dates. `AgendaList` in `src/site/Live.tsx` groups them by month and filters without regard to case or diacritics.
- Letterheads in public PDFs give the brand colour, postcode and fiscal code.
- A poster can be used when it is cropped above the contact box; read the whole picture for mobile numbers first.
- A black-and-white logo traced from the 3000 px file gave the header logo, the page-header drawing (its left half) and the icon.
- `Status` in `Live.tsx` changes "open" to "ended" by itself after the deadline in the page data.
- Always use an unusual port for `serve.mjs` and check the title: a common one belonged to another site's server.
