# traditiigiurgiu

Prototype for Centrul Județean de Cultură și Artă „Eugenia Popescu-Judetz” Giurgiu.
Source: https://traditiigiurgiu.ro/ (robots.txt allows the public pages). Romanian only. Read on 22 December 2026.

## Original menu and where each item went

| Original item | Here |
| --- | --- |
| Concurs interjudețean de pictură „Tradiții și culori de sărbători” | Festivaluri › `/traditii-si-culori-de-sarbatori` |
| Regulamente festivaluri | Festivaluri › `/regulamente-festivaluri` |
| Școala Populară de Arte | group: `/scoala-populara-de-arte`, `/inscriere` |
| Activitatea noastră în imagini | Activitatea noastră › `/imagini` |
| Noutăți | Activitatea noastră › `/noutati` |
| Despre noi | group: `/despre-noi` |
| Anunțuri | `/anunturi` |
| „Lumină din lumină” | Festivaluri › `/lumina-din-lumina` |
| „Pe marginea Dunării” | Festivaluri › `/pe-marginea-dunarii` |
| Articole, Evenimente, Foto / Video | links in the archive section of `/noutati` |
| Publicații | Activitatea noastră › `/publicatii` |
| Declarații de avere, Transparență salarială, Strategie anticorupție, Achiziții publice | `/documente` |
| Home (viziune, misiune, obiective) | `/despre-noi#misiune` |
| Contact | highlighted button, `/contact` |
| Documente instituție, Legislație, Politică de confidențialitate | `/documente` |
| Program de activități | Festivaluri › `/program-de-activitati` |

## Questions for the institution (marked „De completat de instituție” on the pages)

- What are the opening hours for the public, and the Facebook and YouTube addresses?
- What are the fees for preparatory, basic and advanced courses, the enrolment period, the first day of classes and the timetable?
- Who teaches violin, do the e-mail enrolment steps from 2023–2024 apply, and is there a summer school in 2027?
- What are the 2027 programme and festival dates, who won „Pe marginea Dunării” 2026, and what took place at the 18 December 2026 festival?
- In which year was the institution founded and renamed? Can it send a text about Eugenia Popescu-Judetz and photos of the building?
- Can it send issue 10 of „Comori vlăscene”, the 2026 budget, integrity reports after 2022 and the contact person for Law 544/2001?
- What is the hobby course fee per semester?

## Sources used

- Hobby course fee: 250 lei per semester, from the 2026–2027 form.
- „Pe marginea Dunării” 2026: 30 September – 1 October, from the rules and poster.
- „Mugurel de sălcioară” 2026: 4 April, from the poster.
- Mica Unire 2026: 24 January, from the news.
- „Tradiții și culori de sărbători” 2026: deadlines of 24 April and 1 May, for different stages.
- „Șezătoarea”: the 2024 rules (20th edition, 16 February – 25 April 2024) are listed under 2024.
- The new name of the institution is used.

## For the next site

- Started from the `src/site` layer of `traditiigorj`. New blocks: `gallery`, `dates` (three dated items), `program` (yearly programme by month, with items that have only a month).
- The front page has a wide photo over a colour band. The band keeps text off the photo at every width.
- The logo emblem was traced per colour: enlarge 12 times, one mask per colour, `potrace`, then join the paths. Its ornament is the only motif.
- WordPress makes 1024 px versions of large photos (`name-1024x683.jpg`). Linking those avoids most copies in git; check each address first, some sizes do not exist.
- Tests load linked photos from the official website. Answer them from a local cache with Playwright `route`, one download at a time.
- Course ages, festival rules and forms are in pictures.
- No pupils' names or photos with recognisable children are used; result lists are linked on the official pages.
