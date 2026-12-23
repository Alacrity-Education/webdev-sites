# aeroq: AEROQ SA, organism de certificare, București

Source: https://aeroq.ro/ (Romanian, with some English pages). Read on 23 December 2026. No robots.txt,
no terms page, copyright line only.

## Original menu and where each item went

The original is one flat list, "Cuprins"; the groups of services are on its home page.

| Original | Here |
| --- | --- |
| Prezentare | Prezentare > Despre AEROQ (`/prezentare`) and Acreditări (`/acreditari`) |
| Echipa noastră | Prezentare > Echipa noastră (`/prezentare#echipa`) |
| Servicii (home page) | Servicii, with its two groups: Evaluarea conformității, Formarea auditorilor |
| Certificarea sistemelor de management | `/sisteme-de-management` |
| Verificarea rapoartelor EGES | `/verificare-eges` |
| Certificarea conformității produselor | `/certificarea-produselor` |
| Auditori SM calitate, auditori SM mediu | `/formare-auditori#calitate`, `/formare-auditori#mediu` |
| Clienți | Clienți certificați (`/certificate`), linked registers |
| Sesizări | `/sesizari`, with a link to the form on aeroq.ro |
| Documente | `/documente` |
| Cariera | `/cariera` |
| Contact | `/contact` |
| Știri de presă, Statistica | linked from `/documente`, "Linkuri utile" |
| Linkuri utile (iso.org, renar.ro) | `/documente`, "Linkuri utile" |
| Buletine informative, Seminarii | linked from `/documente`, "Linkuri utile" |
| Forum on-line, Legislație | not brought over; see the questions |
| English pages | one page, `/en`, written from the current facts |

## Sources and decisions

- Accreditations, their dates and the lists of sectors, products and standards come from the RENAR certificates and annexes
  linked on aeroq.ro (scans, read as pictures). They are linked whole: RENAR forbids partial reproduction.
- Certification stages, validity, costs and appeals: P-C-001, P-C-002, P-G-007, P-OV-12, and the 2026 policies.
- The concrete section follows the policy of 7 September 2026 about SR EN 206:2026.
- The certificate registers are published monthly under new file names. Update `registers` in `home`, `certificate` and `en`
  (`content/pages/`) before a presentation; the page also links the list on aeroq.ro.
- The sign was redrawn with arcs from the vector letterhead in the register PDFs (`public/logo.svg`). Its stem runs down
  to the edge of the first screen.
- Photo: the group at the entrance (December 2013) is linked on `/prezentare`; the home page has a cropped copy.
- Requests go by phone or by an e-mail with the fields already written; the forms stay on aeroq.ro and are linked.
- Course programmes leave out the edition years of the standards and ask visitors to confirm them.

## Questions for the owner

- At what hours can people call or visit?
- Which auditors may be named on the team page, and with what specialisations?
- Which edition of the standards do the auditor courses follow, and when is the next course?
- Do seminars, newsletters or the forum continue?
- Is there an application form for management systems and products that visitors may download?
- Which phone number should be shown first?
- Is there a newer team photo?

## For the next site

- A letterhead in a PDF made from Word often holds the logo as a vector: `pdftoppm -r 1800` on that corner, then `potrace`
  or arcs drawn over the measured points.
- Block components for a certification body: `src/blocks/Aeroq.tsx` (services with accreditation and expiry, three-year
  cycle, registers) and `src/blocks/Text.tsx` (steps, tables that stack on phones, documents).
