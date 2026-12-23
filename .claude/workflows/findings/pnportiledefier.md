# pnportiledefier

Source: https://pnportiledefier.ro, read on 22 December 2026. Romanian only.

## Original menu and where each item went

The original has a top bar of 7 items and a different left column in each section. The left columns became the dropdowns; the same list stays at the left of every inner page on wide screens.

| Original | Here |
| --- | --- |
| Prima pagină: Informații generale | /informatii-generale |
| Localizare, Hartă | /localizare, /localizare#harta |
| Documente avizare | /avize |
| Tarife prestații servicii | /tarife |
| Anunțuri; Noutăți | /anunturi, also the highlighted button |
| Informare publică, Informația de mediu | /informare-publica, #informatia-de-mediu |
| Sugestii / Recomandări | /contact#sugestii |
| Prelucrare date, Tur Virtual 3D, Canal YouTube | external |
| Management: Plan de management, Administrație, Proiecte | /plan-de-management, /administratie, /proiecte |
| Declarații de avere și interese | external |
| Consiliu Științific, Consiliu Consultativ | /consilii#stiintific, #consultativ |
| Comitet Director | /informare-publica#comitet-director |
| Pază: Regulament, Restricții, Legislație | /regulament, /restrictii-si-avertizari, /legislatie |
| Turism (8 items) | /scurt-istoric, /forme-de-turism, /trasee (15 pages), /cazare, /reguli-de-vizitare, /legende, /galerie-foto, #prezentari |
| Comunități (6 items) | /comunitati-locale, /asezari-umane, /activitati-educative, /evenimente, /muzee, /evenimente#pnpf |
| Biodiversitate (6 items) | /biodiversitate, /istoricul-cercetarilor, /flora, /fauna, /habitate, /stiati-ca |
| Contact: Date de contact, Adrese utile, Sugestii | /contact, /adrese-utile, /contact#sugestii |

## Sources used

- Director: the March 2026 bulletin, with a note.
- Visitor centre: Centru Civic nr. 2 (rules page, 18.12.2026), marked on `/contact`.
- Area: 115.655,80 ha (Law 5/2000) and 128.196 ha (2026 management plan). Both are explained.
- Regulation: our summary follows the annex of the 15.10.2025 draft; the published text (514 MB) was not compared.
- Access to full-protection zones: the rules page (18.12.2026) and the regulation (2025 draft) are both on `/reguli-de-vizitare`.
- Commercial filming: act no. 1433/2017 and the fee list, noted on `/tarife`.
- Trails: the trail pages have notes from the 2021 monograph.
- Trail texts follow the visiting rules: no plant gathering.
- The ethnic percentages of 1992 are not used.

## Questions for the park

- What is the status of the trails, and which are closed?
- On which days are the visitor centre and information points open, and at which address is the visitor centre?
- Where are fire and camping allowed, and what are the fee and procedure of the access permit?
- How are guided tours booked, how long are they, and what is the price with VAT?
- What is decision 295, who are the members of the Comitet Director and of the Consiliul Consultativ, and who handles community relations?
- Which lodging list applies?
- Can the park send the texts of the legends, recent population data, the dates of events and the museum hours?
- Which access rule applies on marked trails inside full-protection zones?

## Lessons

- The best photo was inside a PDF: the monograph's cover holds the gorge at 1696 px, while the web gallery stops at 800 px. `pdfimages -list` shows sizes quickly.
- The logo was redrawn as SVG from the 112 px copy in the bulletin, without its small lettering.
- Trail blazes (coloured triangle, circle or stripe on white) work as both the site's motif and useful information.
- `crawl.mjs` loads every linked photo, three at a time. With a photo gallery that is many requests to the source site, so run it once.
- Check superlatives ("the shortest") against the site's own table.
