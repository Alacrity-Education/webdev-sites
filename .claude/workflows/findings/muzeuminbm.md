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
| Expoziții > permanentă; temporare (3 pages); Impresii | `/expozitia-permanenta`; `/expozitii-temporare/{la-sediu,in-romania,in-strainatate}`; Impresii is an external link, because it carries visitors' names |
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

## Open placeholders

- Closing dates of the four temporary exhibitions open in October 2026. The butterfly exhibition was announced until 10 August 2026 and was still open in October.
- Total number of pieces today (the latest total found is 20.914, in the 2018–2021 activity report).
- The team today: the official list is from January 2023, and posts from 2026 name one more curator.
- Price of an educational lesson: 3 lei on a page from 2015, absent from the 2026 price list.
- Prices at the stand and whether it sends by post; the full list of publications after 2013.
- Parking and public transport; guided tours for groups of more than 10; hours on the 2027 public holidays.
- The year of three exhibitions in the official lists.

## Official pages that disagree

- Collection size: 20.394 pieces on 1 January 2016 (collection page), 20.914 in 2021 with the teaching collection (activity report 2018–2021, page 5), "over 17.000" in a post from July 2026 and "over 16.000" on an undated page. The text gives 2016 and 2021 with their dates; the chart by collection is from 2016, the only split published.
- "Jubiliară 50": opened in December 2025 in one post, official opening on 16 January 2026 in another. The page gives both.
- Phone and e-mail: the price and education pages write them differently; the contact page is used.
- The volcanism ended 7 or 7,1 million years ago, depending on the page. The geology pages keep their own figures; the exhibition page gives none.
- Age of the Chiuzbaia flora: 6–10 million years on the site of the reserve, 5,5–11 on the collection page. The first is used.
- Minerals first described in the area: nine on the older pages. Baiamareite was added in 2025, so the page names the nine and the new one, without a total.
- Limpedea and Ilba have the same convention number, 17, with different dates. The coordinates of Limpedea need confirming, so the page gives directions only.
- The size of one gold specimen (two photos, 8 × 5 × 35 cm) needs confirming and is left out.
- The idea of the collection is dated 1968 on one page and 1969 on another; the timeline follows the history page.

## For the next site

- Read the activity reports (`pdftotext`), not only the pages: the newest collection total, the accessibility details and the magazine are only there.
- `/wp-json/wp/v2/posts`, `/pages` and `/media` give the texts, the date each page was last changed and the photo sizes in a few requests.
- The hero and the photos of the three protected areas are resized copies in `public/images/`. All the other photos are linked.
- The ticket shop (easy2visit.com) refuses Claude in `robots.txt`. It is only linked, and nobody here has opened it. The 3D models are on a partner's platform (xplor3d.com): they are linked without thumbnails. On 22 December 2026 its `robots.txt` answered with a server error, so the links were not opened: open one by hand before a presentation.
- Many event photos show pupils. Those events use a photo of the hall instead.
- The official gallery names its photos by mineral, mine and size: enough for a filter without writing anything new.
- Pictures: the museum numbers its cases on hexagonal plinths and calls the hexagon its symbol. It is the only motif here.
