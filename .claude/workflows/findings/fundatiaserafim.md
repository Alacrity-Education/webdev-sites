# fundatiaserafim

Redesign of Fundația Serafim România, Roman (https://www.fundatiaserafim.ro). Read in December 2026.
Romanian only, as the original. 14 pages, plain CSS, own blocks in `src/blocks/serafim/`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (Fundația, Misiunea, Noutăți, Scopul, Contactează-ne) | `/` |
| Proiecte | `/proiecte`, first entry of the dropdown („Toate proiectele”) |
| Proiecte > Centrul Comunitar | `/proiecte/centrul-comunitar` |
| Proiecte > Activități educaționale | `/proiecte/activitati-educationale` |
| Proiecte > Donații | `/proiecte/donatii` |
| Proiecte > Grădinița Kenya | `/proiecte/gradinita-kenya` |
| Proiecte > Clubul Serafim | `/proiecte/clubul-serafim` |
| Proiecte > Clubul Alcoolicilor în Recuperare | `/proiecte/clubul-alcoolicilor-in-recuperare` |
| Proiecte > Grădinița Ecuador | `/proiecte/gradinita-ecuador` |
| Proiecte > Dăruind vei dobândi | `/proiecte/daruind-vei-dobandi` |
| Ajută și tu | `/ajuta-si-tu` |
| Știri | `/stiri`: all posts from 2010 to 2023, shortened, each linked to the original |
| Contact | `/contact` |
| Galerie foto (footer only) | `/galerie-foto`, in the footer and linked from the home page |

The order is kept. Added: the highlighted „Donează” button, which leads to the bank accounts.
Consiliere juridică has no page in the original menu; it is a section of `/proiecte`.
The post „Jurnalul de bord al excursiei” is covered by the entry about the same trip.

## Sources

- The foundation is the Romanian branch of Stichting Serafim Helpt (Leusden, serafim.nl). Its annual reports are the source for 2023-2025, always named on the page.
- The free transport service, its five localities and the phone number are from the foundation's own flyer, pictured on page 5 of the Dutch report for 2023.
- The product list of the Centrul Comunitar is on its gate, in a photo.

- In which year was the adapted minibus received: 2023 or 2024? It is an open question on `/proiecte/donatii`.
- The president's name is written Iosif Dim.
- For posts of 2012 and 2013, the day of the event is shown.
- Legal advice: is the period February 2011 - September 2013? The projects page's period is used.
- Kindergarten in Ecuador: the project page's dates are used (started November 2010, opened 7 December 2011).
- Bank account and income tax: those of the current page (3.5%, Banca Transilvania).

## Questions for the foundation

- Do the transport service, both clubs and the Centrul Comunitar run at present; schedule, address, contact person?
- Totals for 2023, 2024 and 2025?
- Form 230 and its deadline for the current year; tax rules and contract for sponsors; where to bring goods?
- Public opening hours. Current state of the kindergartens in Kenya and Ecuador?
- Dates of the activities in Săveni, and photos there without recognisable children?
- Original vector file of the emblem?

- The recovery club's address and hours (Strada Siretului 2, Friday 17:00-18:30) are shown as published on the official page. Do they still apply?
- Both phone numbers of the official Contact page are on `/contact`; everywhere else only the first.

## For the next site

- Reports of a parent or partner organisation, and the pictures in them, can hold later facts than the posts.
- The emblem is traced from the 512 px site icon of the parent foundation (same drawing), not from the small header logo.
- An SVG with potrace's own coordinates (tens of thousands of units) fails in some converters. Scale the path down to a few hundred units.
- Pages in folders: `[...slug]` with a slash in the page's `slug`.
- All 25 photos are linked. Photos showing children up close, people in bed or at home were left out.
