# cnpsuceava

Redesign of Camera Notarilor Publici Suceava, the chamber of notaries for Suceava and Botoșani counties (https://www.cnpsv.ro/).
Read on 22 December 2026. 16 pages, Romanian only, like the original. Plain CSS, own blocks in `src/blocks/site/blocks.tsx` (adapted from ager).
robots.txt closes `/adrese/`: nothing there was read or linked.

## For a sister site (another chamber)

- `content/globals/chamber.json` holds every fact of the chamber: name, offices, hours, fees, bank account, council, audiences, leaves, duty roster, notary offices by town, exams, archives, in memoriam, sources, date read.
- Page texts take figures from it with `{{path.to.value}}`, for example `{{offices.0.phone}}` or `{{services.succesiuni.fees.3.fee}}`. A wrong path fails the build. A path alone in a string, such as `"items": "{{exams}}"`, stands for the whole list.
- `content/globals/map.json` holds the outline of the counties and the towns. It comes from OpenStreetMap (Nominatim, `polygon_threshold=0.008`), projected to a width of 760.
- To change by hand: those two files, `public/semn.svg`, `semn-alb.svg`, `favicon.*`, `og.png` (outline of the counties), the links to request forms and laws in `content/pages/`, the county names in a few leads and descriptions, `content/globals/header.json`.
- `roster` is empty. Fill it with `{from, to, name, phone}` and the list replaces the placeholder. Entries that have ended disappear by themselves, like the leaves.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Date generale | dropdown, `/date-generale` first |
| Apostilă, Arhivă, Relații cu publicul, Evidența succesiuni | `/apostila`, `/arhiva`, `/relatii-cu-publicul`, `/succesiuni` |
| Examen notar stagiar, definitivat, schimbare sediu, admitere | `/examene`, newest documents, older ones external |
| Modificări activitate notarială | `/activitate-notariala` |
| Citații notariale | external link on `/activitate-notariala#citatii` (personal data, not copied) |
| Cadrul legal, Legislație | `/legislatie` |
| Statut UNNPR, UINL, Casa de Asigurări, Codul deontologic | `/legislatie#statute`, external |
| Ziua porților deschise, Alte informații | `/informatii-publice` |
| Protecția datelor | `/informatii-publice`, external |
| In memoriam | `/in-memoriam`, shortened |
| Structura Camerei: Colegiu director, Președinte | dropdown, `/structura-camerei` |
| Notariat, Info, e-mail | "Pentru notari", external (sign-in pages) |
| Contact: Sediu, Birouri notariale, Camere notariale | dropdown: `/contact`, `/birouri-notariale`, `/contact#camere` |
| (new) | `/tarife` and `/acte-necesare`, gathered from the service pages |

## Where official pages disagree

- Seat and number of notaries: the contact page (Curtea Domnească 6, 81 notaries in 2026) is used, not the older page of the map of chambers.
- Anexa 24: 21 lei and the account on the current service page; Decision 6/2015 has 20 lei and another account. The decision is used only for the county, the original certificate and the earliest day.
- The undated list of offices has 82 names, the contact page says 81. Only 81 is stated.
- Stănciulescu-Olarean is listed under Rădăuți and Siret with different telephones: shown once, under Siret, with both. The same for Sehlanec in Negostina.
- Trușești: "Clim Irina-Mihaela" in the list, "Bărculeț Irina-Mihaela" in summonses of 2025. The list is used.
- Rotaru Raul Gabriel: Vatra Dornei on the council page, Suceava in the list of offices. Each page keeps its own.
- No offices are listed for Verești and Broșteni, so they are left out.

## Placeholders

- How inheritances are assigned between notaries; Anexa 24 for Botoșani county.
- Documents for sale, donation, power of attorney, inheritance, divorce: linked to the pages of the national union.
- Duty roster; opening hours of the notary offices; telephones of a few offices or branches.
- Fee norms in force: the chamber has only the text of 2011.
- Diacritics in names; term of the council; dates of the next exams; open days after 2023; list of states newer than 2017.

## For the next site

- The national union (uniuneanotarilor.ro) explains competence, documents and fees. Its register forbids automated extraction: link it, do not query it.
- Names were published without diacritics. Only spellings found on the chamber's own pages were restored; the page says so.
- An OpenStreetMap search for a town's name can return the county or a river: check the coordinates.
- Labels on an SVG map stay readable on phones only if the font grows below 600 px; dark text on a pale map may cross borders.
- The contact page has no opening hours: they are on the service pages, so both are named as sources.
- A `<caption>` needs `display: block` when a table is stacked on phones, and no later rule may set it back: otherwise it wraps after every word.
