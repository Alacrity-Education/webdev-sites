# lignaprod

Prototype for Ligna Prod SRL, custom furniture, Piatra Neamț. Source: https://lignaprod.ro/, read on 22 December 2026. Romanian only, like the original.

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

## Questions for the firm

- Which opening hours apply?
- How do production, delivery and fitting go after the contract, how long do they take, what warranty is given and which area is served?
- What are the prices?
- Which trademark and ISO 9001 certificates are in force?
- Which recent projects should be added?
- Can the firm send more photos of the projects from September 2014 to June 2015?

## Choices about facts

- The pages say "din 1993".
- The supplier lists on "Despre noi" and "Parteneri" each follow their own source page.
- The three statements by collaborators are the company's own, each with a link.
- Project captions are shortened from the official ones.
- The activity code and the bank accounts are not used.

## For the next site

- 343 photos are linked; nine over 1 MB have smaller copies in `public/images/`.
- Use the numbered photos for covers, and keep client names out of the text.
- Seven catalogue cards fit as four and three; with three columns one card is left alone.
- `SiteMenu.tsx` here accepts `href` on a group inside a panel, so "Bucătării", "Biblioteci", "Dormitoare" and "Birouri" are links to their own pages, as in the original menu. The shared part draws such headings as plain text.
