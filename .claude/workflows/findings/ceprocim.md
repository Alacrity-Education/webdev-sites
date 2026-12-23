# ceprocim

Research, testing and certification company for cement and building materials, Bucharest, Sector 6.
Official site: https://www.ceprocim.ro/. Romanian at `/` (27 pages), English at `/en` (18 pages).
Plain CSS and typed JSON; the bilingual structure comes from `site/interaudit`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` (logo) |
| Despre noi: Scurt istoric, Management și Organizare, Certificări și recunoașteri | `/despre-noi`, `/scurt-istoric`, `/management`, `/certificari` |
| Participări/comunicări la manifestări științifice | `/participari-comunicari`, in the group "Manifestări științifice" |
| Activități | `/activitati` |
| Audituri, măsurări tehnologice, energetice și de mediu | `/audituri-si-masurari`, one section for each of the six areas |
| Proiecte Naționale, PNRR | `/proiecte-nationale`, `/pnrr` |
| Servicii | `/servicii` |
| Elaborarea de studii și cercetări geologice | `/studii-geologice` |
| Evaluarea și verificarea constanței performanței / Certificarea produselor | `/certificarea-produselor` |
| Scheme de Încercări Interlaboratoare | `/scheme-interlaboratoare` |
| Încercări produse pentru construcții și analize deșeuri combustibile | `/incercari-de-laborator` |
| Cursuri de perfecționare, Standardizare, Gestionarea patrimoniului imobiliar | `/alte-servicii` |
| Verificarea emisiilor de gaze cu efect de seră | `/emisii-gaze-cu-efect-de-sera` |
| Procesarea/coincinerarea deșeurilor | `/procesarea-deseurilor` |
| Inginerie | `/inginerie`, one section for each of the six services |
| Organizarea de manifestări științifice | `/manifestari-stiintifice`, in the group "Manifestări științifice" |
| Infrastructură de cercetare: Brevete, Distincții | `/infrastructura-de-cercetare`, `/brevete-si-distinctii` |
| Relația cu investitorii | `/relatia-cu-investitorii` ("Investitori" in the menu); archive years link to the official pages |
| Noutăți: Achiziții publice | `/achizitii-publice`; each category links to the official page |
| Noutăți: Anunțuri | add it when there is an announcement to show |
| Cariere | `/cariere`, in the group "Noutăți" |
| Contact | `/contact` (header button) |

English has the pages that have English text on the official site, plus a translation of `/alte-servicii`.
The other menu entries lead to the Romanian page and say so.

## Sources and choices

- Capital, legal address and founding act: the articles of association updated in 2026. Employees and turnover: the 2025 annual report.
- "Services are provided on the basis of an offer and a contract": the 2025 annual report.
- Validity dates: read on the certificates themselves. Products, systems and standards under RENAR ON 063 and ON 081: the annexes of 18 May 2025 and 25 June 2020.
- Fees and deadlines of the interlaboratory schemes: the registration forms and instructions of the 2026 rounds. Change them when the next round opens in September.
- General phone numbers and the office e-mail only. Board and management are named as on the official management page.
- References are shown with their years, inside blocks that open on request.
- Photos are linked, none shows a recognisable person. `public/sediu-ceprocim.jpg` is our crop of the site's banner. `public/og.png` is our composition.
- The mark is redrawn as arcs of circles from the letterhead; the round corner of the photos repeats its curve.

## Questions for the company

- Which opening hours apply for visitors and for samples?
- What are the calendar and the fees of the courses?
- Which accreditation certificates are in force for LMTM and for voluntary ETICS certification?
- Which editions of CONSILOX and PT-Conf come next?
- Which photos of the laboratories and of the headquarters may be shown?
- Which products are accredited today?

## For the next site

- Word forms (.docx) hold fees, deadlines and delivery costs. Unzip `word/document.xml` and read it.
- Letterheads in PDFs are a good source for a logo.
- Read the annex of each accreditation certificate, and list under its number only the products, systems and standards of the annex.
- Pages that exist in one language only: `getPairs()` leaves them out, and the language switch then leads to the home page.
