# pnportiledefier

Source: https://pnportiledefier.ro (robots.txt: 404, no restrictions), read on 22 December 2026. Romanian only.

## Original menu and where each item went

The original has a top bar of 7 items and a different left column in each section. The left columns became the dropdowns; the same list stays at the left of every inner page on wide screens.

| Original | Here |
| --- | --- |
| Prima pagină: Informații generale | /informatii-generale |
| Localizare, Hartă | /localizare, /localizare#harta |
| Documente avizare | /avize |
| Tarife prestații servicii | /tarife |
| Anunțuri; Noutăți (no page behind it) | /anunturi, also the highlighted button |
| Informare publică, Informația de mediu | /informare-publica, #informatia-de-mediu |
| Sugestii / Recomandări | /contact#sugestii |
| Prelucrare date, Tur Virtual 3D, Canal YouTube | external |
| Management: Plan de management, Administrație, Proiecte | /plan-de-management, /administratie, /proiecte |
| Declarații de avere și interese | external |
| Consiliu Științific, Consiliu Consultativ | /consilii#stiintific, #consultativ |
| Comitet Director (no page behind it) | /informare-publica#comitet-director |
| Pază: Regulament, Restricții, Legislație | /regulament, /restrictii-si-avertizari, /legislatie |
| Turism (8 items) | /scurt-istoric, /forme-de-turism, /trasee (15 pages), /cazare, /reguli-de-vizitare, /legende, /galerie-foto, #prezentari |
| Comunități (6 items) | /comunitati-locale, /asezari-umane, /activitati-educative, /evenimente, /muzee, /evenimente#pnpf |
| Biodiversitate (6 items) | /biodiversitate, /istoricul-cercetarilor, /flora, /fauna, /habitate, /stiati-ca |
| Contact: Date de contact, Adrese utile, Sugestii | /contact, /adrese-utile, /contact#sugestii |

## Official sources that disagree

- Director: the March 2026 bulletin names Felix Baratky, the staff page still Marian Constantin Jiplea. The bulletin is used, with a note.
- Visitor centre: Centru Civic nr. 2 (rules page, 18.12.2026) or str. Pamfil Șeicaru nr. 3 (bulletin). The first is used, marked as a gap on /contact.
- Area: 115.655,80 ha (Law 5/2000) or 128.196 ha (2026 management plan). Both are explained.
- Regulation: the web page is older than the plan approved in 2026. Our summary follows the annex of the 15.10.2025 draft; the published text (514 MB) was not compared.
- Access to full-protection zones: the rules page (18.12.2026) asks for a park escort everywhere; the regulation (2025 draft) allows approved trails without one. Both are on /reguli-de-vizitare, marked as a gap.
- Commercial filming: the rules page refers to act no. 1433/2017, while the published fee list is from 2013. Noted on /tarife.
- Trails: the 2021 monograph differs from the trail page on start points (Trescovăț, Valea Morilor de Apă), one duration and two difficulty grades. Shown as notes on the trail pages.
- The trail page invites visitors to gather plants on some trails and the rules forbid it: the invitation was left out.
- Ethnic percentages for 1992 add up to more than 100, so they are not repeated.

## Open placeholders

Trail status and closures; opening days of the visitor centre and information points; places for fire and camping; fee and procedure of the access permit; booking, duration and VAT-inclusive price of guided tours; decision 295 and the members of the Comitet Director; current list of the Consiliul Consultativ; who handles community relations; age of the lodging list; texts of the legends (only titles are published); recent population data; dates of events; museum hours; address of the visitor centre; which access rule applies on marked trails inside full-protection zones.

## Lessons

- The best photo was inside a PDF: the monograph's cover holds the gorge at 1696 px, while the web gallery stops at 800 px. `pdfimages -list` shows sizes quickly.
- The logo was redrawn as SVG from the 112 px copy in the bulletin, without its small lettering.
- Trail blazes (coloured triangle, circle or stripe on white) work as both the site's motif and useful information.
- `crawl.mjs` loads every linked photo, three at a time. With a photo gallery that is many requests to the source site, so run it once.
- Check superlatives ("the shortest") against the site's own table: one trail text claimed it while another trail was shorter.
