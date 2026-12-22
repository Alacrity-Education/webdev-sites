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

## Where official pages disagree

- The adapted minibus: the Dutch report for 2023 says 2023, the one for 2024 says 2024. Shown as an open question on `/proiecte/donatii`.
- The president is Iosif Dim on the Romanian site, Jozef Dim in the Dutch report. The Romanian form is used.
- Some posts of 2012 and 2013 carry an earlier date than the event they describe. The day of the event is shown.
- Legal advice: announced in a post of August 2010, but the projects page gives February 2011 - September 2013. The page's period is used.
- Kindergarten in Ecuador: a post of 2012 says November 2011 - January 2012; the project page gives exact dates (started November 2010, opened 7 December 2011) and is used.
- Posts of 2011 mention 2% of income tax and another bank account. The current page (3.5%, Banca Transilvania) is used.

## Placeholders

- Whether the transport service, both clubs and the Centrul Comunitar run at present; schedule, address, contact person.
- Totals for 2023, 2024 and 2025. Date of the minibus.
- Form 230 and its deadline for the current year; tax rules and contract for sponsors; where to bring goods.
- Public opening hours. Current state of the kindergartens in Kenya and Ecuador.
- Dates of the activities in Săveni, and photos there without recognisable children.
- Original vector file of the emblem.

- The recovery club's address and hours (Strada Siretului 2, Friday 17:00-18:30) are shown as published on the official page, with the open question whether they still apply. The worker's mobile number and private e-mail are left out.
- Both phone numbers of the official Contact page are on `/contact`; everywhere else only the first.

## For the next site

- Look in the reports of a parent or partner organisation when the last post is old, and at the pictures in them, not only the text.
- The emblem is traced from the 512 px site icon of the parent foundation (same drawing), not from the small header logo.
- An SVG with potrace's own coordinates (tens of thousands of units) fails in some converters. Scale the path down to a few hundred units.
- Pages in folders: `[...slug]` with a slash in the page's `slug`.
- All 25 photos are linked. Photos showing children up close, people in bed or at home were left out.
