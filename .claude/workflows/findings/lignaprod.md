# lignaprod

Redesign prototype for Ligna Prod SRL, custom furniture, Piatra Neamț. Source: https://lignaprod.ro/, read on 22 December 2026. Romanian only, like the original.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | "Despre noi" group: `/despre-noi`, `/cum-lucram` (the steps at the end of the original page), materials section |
| Catalog | "Catalog" group, `/catalog` |
| Catalog > Bucatarii: lemn masiv, PAL si MDF, Mese, Solutii tehnice | `/catalog/bucatarii`, one section each |
| Catalog > Bai, Camere tineret, Spatii comerciale | `/catalog/bai`, `/catalog/camere-tineret`, `/catalog/spatii-comerciale` |
| Catalog > Biblioteci: locuinta, director | `/catalog/biblioteci`, one section each |
| Catalog > Dormitoare: Dressing-uri, Comode, Paturi | `/catalog/dormitoare`, one section each |
| Catalog > Birouri: locuinta, directoriale, receptie | `/catalog/birouri`, one section each |
| Parteneri | `/parteneri` |
| Blog | "Proiecte", `/proiecte`: all 35 articles are finished projects, so the label says that |
| Contact | `/contact`, the highlighted button |
| Facebook, YouTube, privacy policy | footer, external links |
| Site search | left out; the projects page has a filter by type |

## Placeholders to fill

- Opening hours.
- Production, delivery and fitting after the contract; duration, warranty, area served.
- Prices (the official site publishes none).
- Validity of the trademark certificate (2006) and of ISO 9001.
- Projects after 29 October 2021.
- Detail photos for nine projects from September 2014 to June 2015: only the cover is shown (one has two more photos).

## Choices about facts

- "din 1993" is used instead of "de peste 20 ani" from the official home page, which has no date.
- The supplier list on "Despre noi" and the one on "Parteneri" differ slightly. Each page here follows its own source.
- The three statements by collaborators are the company's own, dated 6 June 2014, each with a link. Diacritics were added and one ending corrected.
- Project captions are shortened from the official ones, with diacritics.
- The old activity code "CAEN 361" and the bank accounts are left out.

## For the next site

- 343 photos are linked; nine over 1 MB have smaller copies in `public/images/`.
- Client names appear in some file names of cover photos: use the numbered photos and keep names out of the text.
- Seven catalogue cards fit as four and three; with three columns one card is left alone.
- `SiteMenu.tsx` here accepts `href` on a group inside a panel, so "Bucătării", "Biblioteci", "Dormitoare" and "Birouri" are links to their own pages, as in the original menu. The shared part draws such headings as plain text.
