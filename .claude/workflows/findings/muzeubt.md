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
Left out: `/ciorna-automata`, a stray draft with only the relocation notice.

## Differences between official pages

- Art galleries: Piața Revoluției nr. 13 in the documents of May and October 2026 (used here), nr. 12 on the Secții and Contact pages, nr. 3 in the ROF of 2024.
- Iorga house: nr. 14 on the site (used), nr. 12 in the ROF. Săveni: nr. 10 on the site (used), nr. 40 in the ROF.
- Renting the art galleries: 40 lei a day in the October 2026 notice (used), 200 lei a day in the 2025 price list, with 40 only for amateur artists.
- Natural sciences museum, Dorohoi: hours are published, but a notice of November 2024 prepares a move during the renovation. The page says to call first.
- Ethnography museum: hours are published, but its text describes the permanent exhibition as lasting until the building was given back.

## Open placeholders

- Visiting hours of the history museum and where its exhibits can be seen (the permanent exhibition was taken down in 2022).
- Holiday opening hours. Office and audience hours.
- History of the institution. Description of the museum in Ștefănești.
- Upcoming events: none announced on 22 December 2026.
- The only phone published for Ștefănești is a mobile number, so the page links to the official contact page instead.

## Worth knowing

- The Liveni of George Enescu is the village now called George Enescu, in the commune of that name. A map search for "Liveni" finds another village, in Manoleasa.
- Units with a `note` (closures, a planned move) also show "Sunați înainte de vizită" next to their hours, on every page. Add or remove the note and the reminder follows.
- The official pages on E.C.H.R.E. and EVIA describe plans, not results, so the project texts here do the same.
- All photos are linked. The site has smaller copies at `-480x`, `-980x` or `-1024x`, not always all of them: ask with HEAD before listing them in `variants`.
- Some gallery lists and posters show children or pupils' names, so those galleries are only linked.
- The building drawing (`public/cladire.svg`) was traced with potrace from the cover of Acta Moldaviae Septentrionalis XIII, where it is three times larger than in the logo. It is used as a CSS mask, so one file serves the logo, the footer and empty cards.
- Seven menu items plus a button do not fit a 1024 px bar in Romanian: the menu becomes a list below 1280 px.
- Alegreya Sans has ș and ț, but old-style figures by default: set `font-variant-numeric: lining-nums`.

## Fixes after the independent check, 22 December 2026

- `addressCheck` in `content/units/` is shown beside the address on the cards, in both tables and on the unit's page.
- Galeriile de Artă: nr. 13 in the contest rules of May 2026 and in the exhibition rules of October 2026 (docx, art. 3), nr. 12 on the Secții and Contact pages, nr. 3 in the ROF of July 2024.
- Also marked: Casa Memorială „Nicolae Iorga” (14 on the site, 12 in the ROF) and Săveni (10 on the site, 40 in the ROF).
