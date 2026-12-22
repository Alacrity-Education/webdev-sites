# traditiigiurgiu

Redesign prototype for Centrul Județean de Cultură și Artă „Eugenia Popescu-Judetz” Giurgiu.
Source: https://traditiigiurgiu.ro/ (robots.txt allows everything except `/wp-admin/`). Romanian only. Read on 22 December 2026.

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

## Open placeholders (marked „De completat de instituție” on the pages)

- Opening hours for the public; Facebook and YouTube addresses.
- Fees for preparatory, basic and advanced courses; enrolment period, first day of classes, timetable.
- Violin instructor; whether the e-mail enrolment steps from 2023–2024 still apply; 2027 summer school.
- 2027 programme and festival dates; winners of „Pe marginea Dunării” 2026; whether the 18 December 2026 festival took place.
- Founding year, date of the new name, a text about Eugenia Popescu-Judetz, recent photos of the building.
- Issue 10 of „Comori vlăscene”; 2026 budget; integrity reports after 2022; contact person for Law 544/2001.

## Official sources that disagree (each is stated on the page)

- Hobby course fee: 250 lei per semester in the 2026–2027 form (used), 200 lei on the school page.
- „Pe marginea Dunării” 2026: rules and poster 30 September – 1 October (used), yearly programme 23–24 June.
- „Mugurel de sălcioară” 2026: poster 4 April (used), yearly programme 11 April.
- Mica Unire 2026: news 24 January, yearly programme 23 January.
- „Tradiții și culori de sărbători” 2026: two deadlines for sending works, 24 April and 1 May, for different stages.
- „Șezătoarea”: the file listed under 2025 is the 2024 rules (20th edition, 16 February – 25 April 2024), so it is listed under 2024 here.
- The institution's former name is still in some documents. The new name is used here.

## For the next site

- Started from the `src/site` layer of `traditiigorj`. New blocks: `gallery`, `dates` (three dated items), `program` (yearly programme by month, with items that have only a month).
- The front page has a wide photo over a colour band. The band keeps text off the photo at every width.
- The logo emblem was traced per colour: enlarge 12 times, one mask per colour, `potrace`, then join the paths. Its ornament is the only motif.
- WordPress makes 1024 px versions of large photos (`name-1024x683.jpg`). Linking those avoids most copies in git; check each address first, some sizes do not exist.
- Tests load linked photos from the official website. Answer them from a local cache with Playwright `route`, one download at a time.
- Course ages, festival rules and forms were only in pictures.
- Pupils' names, result lists, mobile numbers and photos with recognisable children were left out; result lists are linked on the official pages.
