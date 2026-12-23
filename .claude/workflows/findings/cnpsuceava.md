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
| Citații notariale | external link on `/activitate-notariala#citatii` (not copied) |
| Cadrul legal, Legislație | `/legislatie` |
| Statut UNNPR, UINL, Casa de Asigurări, Codul deontologic | `/legislatie#statute`, external |
| Ziua porților deschise, Alte informații | `/informatii-publice` |
| Protecția datelor | `/informatii-publice`, external |
| In memoriam | `/in-memoriam`, shortened |
| Structura Camerei: Colegiu director, Președinte | dropdown, `/structura-camerei` |
| Notariat, Info, e-mail | "Pentru notari", external (sign-in pages) |
| Contact: Sediu, Birouri notariale, Camere notariale | dropdown: `/contact`, `/birouri-notariale`, `/contact#camere` |
| (new) | `/tarife` and `/acte-necesare`, gathered from the service pages |

## Questions for the chamber

- Seat and number of notaries: Curtea Domnească 6 and 81 notaries, from the contact page, are used. Right?
- Anexa 24: is the fee 21 lei, into the account of the current service page? Decision 6/2015 is used only for the county, the original certificate and the earliest day.
- Which telephones apply to Stănciulescu-Olarean and Sehlanec? Each is shown once, with both.
- Trușești: "Clim Irina-Mihaela" or "Bărculeț Irina-Mihaela"? The first is used.
- Rotaru Raul Gabriel: Vatra Dornei or Suceava? Each page keeps its own.
- Are there offices in Verești and Broșteni?
- How are inheritances assigned between notaries; Anexa 24 for Botoșani county?
- Documents for sale, donation, power of attorney, inheritance, divorce: linked to the pages of the national union.
- Duty roster; opening hours of the notary offices; telephones of a few offices or branches?
- Which fee norms are in force?
- Diacritics in names; term of the council; dates of the next exams; latest open days; current list of states?

## For the next site

- The national union (uniuneanotarilor.ro) explains competence, documents and fees. Its register forbids automated extraction: link it, do not query it.
- Only spellings found on the chamber's own pages have diacritics restored; the page says so.
- An OpenStreetMap search for a town's name can return the county or a river: check the coordinates.
- Labels on an SVG map stay readable on phones only if the font grows below 600 px; dark text on a pale map may cross borders.
- Opening hours are on the service pages, so both are named as sources.
- A `<caption>` needs `display: block` when a table is stacked on phones, and no later rule may set it back: otherwise it wraps after every word.
