# omnitestlaborator

Accredited testing laboratory in Bucharest, Sector 6. Official site: https://omnitestlaborator.ro/, read on 23 December 2026.
Romanian at `/`, English at `/en`, four pages each. Plain CSS and typed JSON; the structure comes from `site/interaudit`.

## Original menu and where each item went

The original menu is flat and exists in Romanian and English, so this one is flat too, in the same order.

| Original | Romanian | English |
| --- | --- | --- |
| Despre noi / About us (front page) | `/` | `/en` |
| Încercări acreditate / Certified tests | `/incercari-acreditate` | `/en/accredited-tests` |
| Certificări (box in the side column) | `/certificari` | `/en/certificates` |
| Contact | `/contact` | `/en/contact` |
| Box with the two burning tests (side column) | tests 4 and 5 of the table | same |
| Annex and certificate links | `/certificari#anexa`, `/certificari#certificat` | same |
| RENAR link | `/certificari` | same |

## Sources and choices

- Tests, materials and reference documents: Annex no. 1 of 4 June 2026 to certificate no. LI 305, copied as printed. The site describes the laboratory by the scope of this annex.
- Accreditation dates: certificate no. LI 305 (first 1 November 2004, renewed 16 October 2023, valid until 15 October 2027).
- Certificate of Excellence: shown with its date, 4 July 2005, and the name on it, Anticorosiv S.A.
- Clients: the list on the Romanian front page, in both languages.
- Contact by role, without names, as published.
- The certificate may not be reproduced in part, so scans are shown whole and linked.
- First screen: our own drawing, a laboratory bench with the five tests; each leads to its row in the table. The headline is the slogan from the logo.
- Logo redrawn from the published one. Photos are linked and shown near their own size; CSS hides the frame that is part of each picture. Photos that show another brand or a label are left out.

## Questions for the firm

- Which opening hours and postal code apply, and which company registration data should be shown?
- How are samples delivered, in what quantity, and what are the turnaround times and prices?
- Which landline number is in use besides the fax?
- Which tests are offered outside the accredited scope?
- Can the firm send larger photographs of the laboratory and a privacy page?

## For the next site

- A test table with four columns works as blocks below 896 px: `src/blocks/Tests.tsx` keeps the table roles and repeats the column names.
- Drawings that are also links replace a row of cards: on wide screens they stand on one line, on phones each has its own line (`Drawings.tsx`, `.bench`).
