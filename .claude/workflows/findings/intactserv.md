# intactserv

Work safety, fire safety and fire extinguisher service in Brăila. Official site: intact-serv.ro.
Fourteen Romanian pages and one English page. Plain CSS and typed JSON; the reader, sections and text helpers come from `site/docontab`, the language layouts from `site/interaudit`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagină (extinguisher service) | `/`, with the full list of checks on `/stingatoare-de-incendiu` |
| Despre noi | `/despre-noi` |
| Servicii > Securitate și sănătate în muncă | `/securitate-si-sanatate-in-munca` |
| Servicii > Protecția mediului | `/protectia-mediului` |
| Servicii > Situații de urgență (PSI) | `/situatii-de-urgenta-psi` |
| Servicii > Implementare sistem integrat | `/implementare-sistem-integrat` |
| Servicii > Resurse umane | `/resurse-umane` |
| Servicii > Formare profesională | `/formare-profesionala` |
| Servicii > Medicina muncii | `/medicina-muncii` |
| Servicii > Verificare, reparare și încărcare stingătoare | `/stingatoare-de-incendiu` |
| Servicii > Analiza de risc la securitatea fizică | `/analiza-de-risc-la-securitatea-fizica` |
| Legislație | `/legislatie`, the acts by title, with a link to the national law portal |
| Oferta cursuri (2012) | `/formare-profesionala` |
| Link-uri utile | `/link-uri-utile` |
| Contact | `/contact` (header button) |
| English | `/en`, one page, as in the original |
| Galerie foto (side menu) | `/despre-noi#sediu`, the rooms as a list |
| Mărturii clienți (side menu) | `/despre-noi` |

## Choices

- First screen: our own drawing of an extinguisher behind the wave of the logo; the needle settles in the green field. The same drawing, on a scale, carries the letters a to f of the firm's list of checks.
- The logo is redrawn as shapes over the enlarged original.
- The official address is plain text and the pages use our own drawing instead of photographs. Nothing is linked or loaded from the official site.
- Header number: the one published both on the home page and on the contact page. The four workshop numbers stand together on the extinguisher page.
- Course conditions carry their date (January 2020) in the heading, and so does the course list (May 2012).
- The list of areas has all 41 counties and Bucharest. It is published for work safety consultancy, risk assessment and PSI, so the pages say it only about those.
- Facts taken from the captions of the photo gallery: room capacities (`/despre-noi#sediu` and the course page), equipment of the medical office and services of the psychology office (`/medicina-muncii`).
- Law titles: grouped by subject, with the year of the list in the heading.

## Questions for the firm

- Opening hours of the office and the workshop?
- Extinguishers: types, prices, turnaround, authorisations, collection from the customer?
- Which phone number is for which service?
- Fiscal code and Trade Register number?
- Which courses should be listed, with which dates, fees and authorisations?
- Which medical unit provides the occupational health checks?
- Which standard should be named for the occupational safety management system?
- Which memberships should be shown?
- Which evaluations of the psychology office and which medical equipment should be listed?
- Which useful links should the page carry?
- Which photographs of the workshop and the building may be shown?

## For the next site

- A menu whose plain items point to sections of the same page would mark all of them as current; `inside()` in `SiteMenu.tsx` skips them here.
- Links to check by hand: legislatie.just.ro, bns.ro, Facebook.
