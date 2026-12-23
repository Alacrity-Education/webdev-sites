# ccajhd: Centrul de Cultură și Artă al Județului Hunedoara

Official site: https://ccajhd.ro/ (Romanian only). Checked 22 December 2026.
`robots.txt` allows all robots, no `Crawl-delay`. The magazine has its own site, revistamioritahd.ro.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | logo, and "Direct la" in the footer |
| Despre Noi | Despre noi > Prezentare și istoric (`/despre-noi`) |
| – Agendă Culturală (PDF) | Despre noi > Agendă culturală (`/evenimente#program-2026`) |
| – Departamente > Ansamblul | `/ansamblul-dragan-muntean` |
| – Departamente > Școala Populară de Artă | `/scoala-populara-de-arta` |
| – Departamente > Serviciul Cercetare | `/serviciul-cercetare` |
| (not in the menu; units named in the 2025 report and regulations) | Departamente > Muzee, galerie și monumente (`/muzee-si-galerie`) |
| – Miorița | `/revista-miorita` |
| Informații de Interes Public | same group; one page with sections (`/informatii-de-interes-public`) |
| – Buletin informativ, Codul Etic, Buget, Hotărâre Înființare, Program, Regulamente, ROI | sections of that page |
| – Fii pregătit | external link |
| – Integritate Instituțională and its 5 items | `/integritate-institutionala`, sections |
| – Carieră, Achiziții Publice | `/cariera-si-achizitii`, two sections |
| – Declarații de avere și interese | external link to the official page |
| – Măsuri Coronavirus | link under "Alte informații" on the public-information page |
| Anunțuri > Festivalul-concurs 2026 | `/anunturi`, `/festivalul-dragan-muntean` |
| Galerie | `/galerie` |
| Evenimente | `/evenimente` |
| Contact | `/contact`, the highlighted button |

## Questions for the institution

- Working days, audience hours, the person responsible for public information?
- School: enrolment and test dates, timetable, documents, application form?
- Ensemble: show calendar, how to invite it?
- Research service: contact person?
- Exact dates and places of coming events, the 2027 programme, the 2027 festival rules?
- "Forma", Mina Petrila, Casa-Muzeu Avram Iancu, Casa Memorială: hours, ticket prices, addresses, phones?
- Budgets for 2024–2026, balance sheets from 2023 on?
- Miorița: where to buy or read it, year of nos. 29 and 30, date of no. 31?
- Photo authors?
- Is the address nr. 30 or nr. 15? nr. 30 is used.
- Which phone applies? 0354 407 407 is used.
- What are the school fees for 2026/2027? Those of the school page are used (500 lei for adults, dance and traditional art).
- What number did the 2025 festival edition have? It is not numbered.
- On which dates were "Dialoguri peste timp", "Illusorium", "Memoria obiectului", "Echoes from the Shadows" and "Salonul de iarnă" at Forma? They are left out.
- Does Casa Regională a Creației Populare date from 1956 or 1968? 1956 is used.

## For the next site

- A magazine's missing years can be on its cover PDFs. Nos. 27 (2021) and 28 (2022) were found there.
- The law link (`legislatie.just.ro`) answers 403 to scripts; open it by hand.
- WordPress keeps smaller versions of uploads even when its pages only use the thumbnail and the original. Check `<name>-768x<h>.jpg` and `<name>-1536x<h>.jpg` with a slow `curl -I`; if they exist, use them in `srcSet` on linked photos. No copies needed. Here: field `srcSet` in `content/media`, read by `Picture` in `src/site/ui.tsx`.
- Two photos are cropped copies in `public/images/`, to leave children in the background out of the picture.
- Browser tests load linked photos from the official site every time. Route those addresses to local copies in Playwright (`context.route`), and check the real addresses once, slowly.
- Another site's preview may already hold a port. Take a free one from the system and check the page title before believing a screenshot.
- In `SiteMenu`, a plain link after a titled sub-group looks like part of it. A line above it fixes that (`globals.css`).
