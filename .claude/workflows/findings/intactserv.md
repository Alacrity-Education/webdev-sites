# intactserv

Work safety, fire safety and fire extinguisher service in Brăila. Official site: https://www.intact-serv.ro/, read on 23 December 2026.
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
| Legislație | `/legislatie`, linked texts and the 2007 guide |
| Oferta cursuri (2012) | `/formare-profesionala` |
| Link-uri utile | `/link-uri-utile` |
| Contact | `/contact` (header button) |
| English | `/en`, one page, as in the original |
| Galerie foto (side menu) | `/despre-noi#galerie` |
| Mărturii clienți (side menu) | `/despre-noi` |

## Choices

- First screen: our own drawing of an extinguisher behind the wave of the logo; the needle settles in the green field. The same drawing, on a scale, carries the letters a to f of the firm's list of checks.
- The logo is redrawn as shapes over the enlarged original.
- The photos are linked from the official site. The workshop photos are about 400 px wide, so no photo in a grid is wider than 25rem.
- Header number: the one published both on the home page and on the contact page. The four workshop numbers stand together on the extinguisher page.
- Course conditions carry their date (January 2020) in the heading, the older course list too (May 2012).
- The list of areas has all 41 counties and Bucharest. It is published for work safety consultancy, risk assessment and PSI, so the pages say it only about those.
- The captions of the photo gallery hold facts too: room capacities (gallery and course page), equipment of the medical office and services of the psychology office (`/medicina-muncii`).
- Law texts: grouped by subject, with the year in the heading.

## Questions for the firm

- Opening hours of the office and the workshop?
- Extinguishers: types, prices, turnaround, authorisations, collection from the customer?
- Which phone number is for which service?
- Fiscal code and Trade Register number?
- Which courses run now, with which dates, fees and authorisations?
- Which medical unit provides the occupational health checks?
- Which standard is used now for the occupational safety management system?
- Is the membership of the Romanian Association for Safety and Health at Work current?
- Which evaluations does the psychology office do now, and is the list of medical equipment current?
- Which addresses should the useful links have for the Ministry of Labour, ISU București-Ilfov, the national centre for fire safety and civil protection, the Public Health Institute in Bucharest and INID?
- Larger photos of the workshop and a photo of the building?

## For the next site

- A menu whose plain items point to sections of the same page would mark all of them as current; `inside()` in `SiteMenu.tsx` skips them here.
- Links to check by hand: legislatie.just.ro, bns.ro, Facebook.
