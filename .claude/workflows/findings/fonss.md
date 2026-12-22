# fonss (fonss.ro), December 2026

Federation of social-service NGOs, Iași. Romanian, with one English page (`/en`) from the official English introduction.
Built from own components and plain CSS, JSON content.

## Original menu and where it went

| Original | Here |
| --- | --- |
| Acasă > Despre noi | `/despre-noi` |
| Acasă > Statut, Cotizație, Manual de proceduri | `/documente#statut`, `#cotizatie`, `#manual` |
| Acasă > Linkuri utile, Contact | `/linkuri-utile`, `/contact` |
| Top bar: Parteneriate, Întreprindere socială | Acasă group: `/parteneriate`, external link to Expert Team |
| Top bar: Catalogul serviciilor sociale | Highlighted button, `/catalogul-serviciilor-sociale` |
| Activități > Advocacy, Campanii, Activități & Evenimente | `/advocacy`, `/campanii`, `/activitati-evenimente` |
| Activități > Centrul de Urgențe Sociale | `/proiecte/centrul-de-urgente-sociale` |
| Activități > Proiecte (în desfășurare, finalizate) | `/proiecte` and one page per project, grouped by the dates on their pages; BAM SKILLS and FEMLIFE come from 2026 news |
| Promovare > Știri, FONSS în presă, Media, Vocea ONG | `/stiri`, `/fonss-in-presa`, `/media` (sections), external link |
| Resurse > Publicații, Rapoarte, Studii | `/resurse` (sections) |
| Membrii FONSS | `/membrii-fonss`: search by name or place, filter by county |
| Achiziții | `/achizitii` |
| Limbă | English link in the menu |

## Placeholders

Amounts of the membership and joining fees, office hours, annual reports after 2019, catalogue records of the other organisations,
period of the Industria Binelui project.

## Facts and choices

- 47 members (Despre noi, April and July 2026 news). Older pages give 46 and 44.
- August 2014 and 32 members: news of 23 November 2017 (fonss.ro/5-noi-ong-uri-fonss). An older post says the founding papers were signed on 28 April 2014.
- General assembly of 14 December 2023: the date is on the slide in the photo itself. The official catalogue (fonss.ro/business-directory) counts one record.
- The board was elected at the end of 2023 for three years. Check it again after January 2027.
- The county filter is derived from the published addresses: 15 counties and Bucharest. The federation reports services in 26.
- News items are short summaries that link to the full text on the official site. News, press and procurement notices share `content/news/`, told apart by `tags`.
- The catalogue filters use the official categories. Add a record as a file in `content/services/`.
- Joining conditions and the fee deadline come from the 2021 procedures manual (PDF, sections I.3 and I.4) and the scanned statute (art. 10-13).

## For the next site

- Read the PDFs of statutes and manuals before marking a rule as missing: the joining procedure was only there.
- `src/components/MemberSearch.tsx` is a reusable filter: ignores diacritics, keeps the search in the address, all entries in the prerendered HTML.
- `global-not-found.tsx` can render the Romanian root layout, so header and footer are not written twice.
- Six menu items plus a button do not fit at 1024 px: the bar starts at 1180 px here (both media queries in `site-menu.css`).
- A logo published only at 251 px traced well when each flat colour was separated first and traced on its own.
- WordPress thumbnails (`-150x150`) are cropped. The address without that ending gives the whole logo; check its size.
- `crawl.mjs` reports the English page, because it looks for the notice in Romanian.
