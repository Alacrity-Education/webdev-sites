# muzeuminbm: findings

Site: https://muzeuminbm.webdev.alacrity.ro, branch `site/muzeuminbm`. Official site: https://www.muzeuminbm.ro, read on 22 December 2026. Romanian only, like the original.

## Where things are

| To change | Edit |
| --- | --- |
| Opening hours, holiday hours, prices, free entry | `content/globals/visit.json`. The line about today and the holiday table are in `src/components/Today.tsx`; the table disappears by itself after `until` |
| Permanent exhibition, case by case | `content/globals/permanent.json` |
| Temporary exhibitions and the three lists | `content/globals/temporary.json` |
| Gallery (82 specimens, filter by mineral and mine) | `content/globals/specimens.json`; the eight on the home page are chosen by number in `src/app/page.tsx` |
| 3D models | `content/globals/models.json` |
| Geology, collections, protected areas | `content/topics/`, by `group` |
| Events | `content/events/<date>-<nn>.json` |
| Documents, symposium, miners' archive | `content/globals/documents.json` |
| Timeline, team, lessons | `content/globals/history.json`, `team.json`, `education.json` |
| Menu (the footer uses the same data) | `content/globals/header.json` |
| Phones, e-mail, address, date of the last check | `src/site/meta.ts` |

## Original menu and where each item went

| Original | Now |
| --- | --- |
| Muzeul > Home | logo |
| Muzeul > Istoric, Victor Gorduza | `/istoric`, `/victor-gorduza` |
| Muzeul > Geologia (5 pages) | `/geologie/…`, same five pages |
| Muzeul > Colecțiile Muzeului (5 pages) | `/colectii` and one page for each collection |
| Muzeu virtual, Tur virtual, Galerie foto | group "Muzeu virtual": `/muzeu-virtual`, the tour as an external link, `/galerie` |
| Expoziții > permanentă; temporare (3 pages); Impresii | `/expozitia-permanenta`; `/expozitii-temporare/{la-sediu,in-romania,in-strainatate}`; Impresii is an external link |
| Publicații | `/stand#publicatii`, in "Informații" |
| Evenimente > recente, Simpozionul | `/evenimente`, `/simpozion` |
| Informații > Publice > Program, Tarife | `/program-si-tarife`, also the highlighted button |
| Informații > Publice > Stand | `/stand` |
| Informații > Publice, the seven document pages | sections of `/informatii-publice`; every document is a link to the official site |
| Informații > Instituție (2 pages) | sections of `/informatii-publice` that link to the official pages |
| Arii protejate (3 sites, management plans) | `/arii-protejate/{chiuzbaia,limpedea,ilba}`, `/arii-protejate#planuri` |
| Proiecte > AFCN (2 pages) | `/proiecte`, `/proiecte/in-lumea-celor-fara-cer`, in "Evenimente" |
| Contact > Date de contact, Echipa, Facebook | group "Contact" |
| Module educație, Muzeul copiilor (outside the menu) | `/educatie` |

The original has eleven groups; four small ones moved into the seven that are left.

## Questions for the museum

- When do the four temporary exhibitions of October 2026 and the butterfly exhibition close?
- How many pieces does the collection hold, and who is in the team?
- What is the price of an educational lesson?
- What are the prices at the stand, does it send by post, and which publications appeared after 2013?
- Is there parking and public transport, how are guided tours for groups of more than 10 booked, and what are the hours on the 2027 public holidays?
- In which years were the three exhibitions of the official lists held?
- What are the coordinates of Limpedea, and the dates of the Limpedea and Ilba conventions?
- What is the size of the gold specimen in the two photos?

## Sources used

- Collection size: the text gives the figures of 2016 and 2021 with their dates; the chart by collection is from 2016.
- "Jubiliară 50": the page gives the opening in December 2025 and the official opening of 16 January 2026.
- Phone and e-mail: the contact page.
- The geology pages keep the figures of their source for the end of the volcanism; the exhibition page gives none.
- Age of the Chiuzbaia flora: 6–10 million years, from the page of the reserve.
- Minerals first described in the area: the page names nine and Baiamareite, without a total.
- Limpedea: the page gives directions only.
- The idea of the collection: the timeline follows the history page.

## For the next site

- Read the activity reports (`pdftotext`) as well as the pages: collection totals, accessibility details and the magazine are there.
- `/wp-json/wp/v2/posts`, `/pages` and `/media` give the texts, the date each page was last changed and the photo sizes in a few requests.
- The hero and the photos of the three protected areas are resized copies in `public/images/`. All the other photos are linked.
- The ticket shop (easy2visit.com) refuses Claude in `robots.txt`. It is only linked, and nobody here has opened it. The 3D models are on a partner's platform (xplor3d.com): they are linked without thumbnails. On 22 December 2026 its `robots.txt` answered with a server error, so the links were not opened: open one by hand before a presentation.
- Events with photos of pupils use a photo of the hall.
- The official gallery names its photos by mineral, mine and size: enough for a filter without writing anything new.
- Pictures: the museum numbers its cases on hexagonal plinths and calls the hexagon its symbol. It is the only motif here.
