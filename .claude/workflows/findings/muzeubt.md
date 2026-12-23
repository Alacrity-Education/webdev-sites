# muzeubt: Muzeul Județean Botoșani

Official site: https://www.muzeubt.ro (Romanian only). robots.txt allows everything, no crawl delay. Read on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | the logo, and "Acasă" in the footer |
| Istoric | `/istoric` |
| Secții (page with cards, no dropdown) | dropdown with the nine units by town; `/sectii`, `/sectii/<slug>` with the original addresses |
| Evenimente | `/evenimente`, five events with their own page, older ones linked to the official site |
| Galerii media | `/galerii-media`: nine linked photos, films, virtual tours, all 36 galleries as links |
| Proiecte, Publicații | one group, "Proiecte și publicații": `/proiecte`, `/publicatii` |
| Informații publice (no page of its own) | dropdown; each item is a section of `/informatii-publice` with direct links to the documents |
| Chestionar privind satisfacția vizitatorilor | external link in the menu |
| GDPR (submenu, seven pages) | external links under a small heading |
| Organigramă (page outside the original menu) | added under Informații publice |
| Contact | `/contact`, form shown but switched off |

Added: "Program și tarife" as the highlighted button, because hours, prices and phones are the most common reason to visit.

## Sources used

- Art galleries: Piața Revoluției nr. 13, from the documents of May and October 2026.
- Iorga house nr. 14 and Săveni nr. 10, from the site.
- Renting the art galleries: 40 lei a day, from the October 2026 notice.
- Natural sciences museum, Dorohoi: the page says to call first.

## Questions for the museum

- What are the visiting hours of the history museum, and where can its exhibits be seen?
- What are the holiday opening hours, and the office and audience hours?
- Can the museum send the history of the institution and a description of the museum in Ștefănești?
- Which events are coming up?
- Is there a phone number for Ștefănești to publish? The page links to the official contact page.
- What are the street numbers of the art galleries, the Iorga house and the Săveni museum, and the daily rent of the galleries?
- Are the natural sciences museum in Dorohoi and the ethnography museum open for visits?

## Worth knowing

- The Liveni of George Enescu is the village now called George Enescu, in the commune of that name. A map search for "Liveni" finds another village, in Manoleasa.
- Units with a `note` (closures, a planned move) also show "Sunați înainte de vizită" next to their hours, on every page. Add or remove the note and the reminder follows.
- The project texts on E.C.H.R.E. and EVIA describe plans, as the official pages do.
- All photos are linked. The site has smaller copies at `-480x`, `-980x` or `-1024x`, not always all of them: ask with HEAD before listing them in `variants`.
- Galleries and posters with children are only linked.
- The building drawing (`public/cladire.svg`) was traced with potrace from the cover of Acta Moldaviae Septentrionalis XIII, where it is three times larger than in the logo. It is used as a CSS mask, so one file serves the logo, the footer and empty cards.
- Seven menu items plus a button do not fit a 1024 px bar in Romanian: the menu becomes a list below 1280 px.
- Alegreya Sans has ș and ț, but old-style figures by default: set `font-variant-numeric: lining-nums`.

## Fixes after the independent check, 22 December 2026

- `addressCheck` in `content/units/` is shown beside the address on the cards, in both tables and on the unit's page.
