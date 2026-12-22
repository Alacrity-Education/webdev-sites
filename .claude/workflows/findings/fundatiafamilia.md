# fundatiafamilia (Fundația Familia, Galați)

Built on 22 December 2026 from https://fundatiafamilia.ro (one page with sections; Romanian only), its
three Word documents and the activity report for 2025.

## Original menu and where each item went

The original menu has no groups.

| Original item | Here |
| --- | --- |
| Home (introduction and "Despre Noi") | `/` and `/despre-noi`; the logo leads to `/` |
| Colaborări | `/colaborari` |
| Proiecte (two projects with a document each; the one for older people is a placeholder on `/servicii`) | Dropdown "Proiecte": `/proiecte`, `/proiecte/centrul-de-zi`, `/proiecte/centrul-de-recuperare`, and `/proiecte/stop-violentei-in-mediul-rural` from the 2025 report |
| Servicii | `/servicii` |
| Redirecționare 3,5% | `/redirectionare`, as the highlighted button |
| Galerie Foto | `/galerie-foto`, with a link to the full gallery on the official site |
| Rapoarte | `/rapoarte`, linking to the official PDF and Word documents |
| Contact | `/contact` |

## Open placeholders

- IBAN and a form 230 with the foundation's details.
- Contact for victims of domestic violence outside working hours, and how admission works.
- Who can apply for a service, with what documents.
- Services for older people: confirm whether they are offered and to whom.
- Reports before 2025.

## Choices

- Figures come from the 2025 report. It gives 12 people a month at the recovery centre; the project description gives 15. The page names both.
- The photos in the gallery show children, so the six used here are crops without faces, kept in `public/images/`.
- The recovery centre shelters victims of violence, so its page has no picture of the building and no address of its own.
- The report is linked on the official site, not copied.
- The logo is the drawing on the report's letterhead, cleaned and tinted. Colours are the navy and blue of the official site.

## For the next site

- "Works since 1997 with X, Y and Z" claims more than "founded in 1997" when each service has its own starting year. The home page said the first; an independent check corrected it.
- The official gallery has no address of its own, so its link opens the front page. The label names the menu item to choose there.
- A halftone logo from a scan traces badly with `potrace`. Blurring it, stretching the levels and using the darkness as transparency gave a clean drawing at small sizes.
- Classroom photos often hold usable crops: shelves, desks, hands, notebooks. Look at the full-size file before giving up on it.
- With seven items and a button, `SiteMenu` needs about 1280 px. Both media queries in `site-menu.css` were raised from 1024 px.
