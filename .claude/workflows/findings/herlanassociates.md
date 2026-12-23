# herlanassociates

Accounting and tax consultancy in Sibiu. Official site: https://www.herlan-associates.ro/, read on 23 December 2026.
Romanian at `/`, English at `/en`, German at `/de`, twelve pages each. Plain CSS and typed JSON; the structure comes from `site/interaudit`, the blocks and style are new.

## Original menu and where each item went

| Original | Here (Romanian address) |
| --- | --- |
| Home | the logo, `/` |
| Servicii | group "Servicii", `/servicii` |
| Servicii: Contabilitate, Taxe, Consultanță | `/contabilitate`, `/taxe`, `/consultanta` |
| News | `/news` |
| Despre H&A | group "Despre H&A"; its text is in the lead of `/compania` |
| Despre H&A: Compania, Echipa | `/compania`, `/echipa` |
| H&A Info | group "H&A Info", one page `/info` |
| H&A Info: Noutăți, Machete, Dicționar | `/info#newsletter`, `/info#machete`, `/info#dictionar`; newsletters, files and the definition are linked |
| Clienți | `/clienti` |
| Parteneri | `/parteneri` |
| Contact | `/contact` |
| Ajutor imediat (button) | header button, `/contact#ajutor-imediat`, with a link to the firm's own form and a prepared e-mail |
| Tarife transparente | "Ce vă garantăm" on the home page and on `/servicii` |
| Detalii legale (footer) | company numbers on `/contact`; the page is linked there and in the footer |

News exists in Romanian and German; the English page is our translation.

## Sources and choices

- Texts: the firm's pages in each language, shortened. English and German wording is edited.
- Address and e-mail: the contact page. The map link is the firm's own and opens number 40.
- First screen: the panorama of Sibiu from the firm's home page, traced in two layers (`public/sibiu.svg`). The mountains are drawn over the photo.
- The footer edge is the battlement of the logo. The logo tower is redrawn; the name is text.
- Photos, portraits and client logos are linked, all under 100 KB.
- Team: name, role and qualification. Personal phone numbers and e-mails are left out.
- Newsletters: the five latest, with their dates, plus a link to the archive.
- The job notice has no date, so visitors are asked to check which positions are open.

## Questions for the firm

- Opening hours?
- Which address and general e-mail should appear: for visitors, and as registered office?
- Current team and qualifications?
- Current list of reference clients, and the number of clients?
- The year of the latest CECCAR award, and the current number of tax inspections per year?
- Are the four templates and the dictionary definition the versions in use?
- Does the German Economic Club have a page to link to?

## For the next site

- A small wide photo with a clear skyline gives a sharp first screen: enlarge it 8 times, blur, threshold at two levels and trace with `potrace`. Fill towers that come out hollow.
- Three languages: every page has a `key`, and `getTranslations()` in `src/data/site.ts` stops the build when one language is missing.
- German headings such as "Unternehmensberatung" overflow at 320 px. `hyphens: auto` with the right `lang` solves it.
- Seven menu items, a button and three languages fit at 1280 px only with no gap between the items.
