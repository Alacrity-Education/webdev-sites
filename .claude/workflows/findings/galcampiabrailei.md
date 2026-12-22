# galcampiabrailei

Asociația Grupul de Acțiune Locală Câmpia Brăilei, Unirea, județul Brăila. Official site: `www.galcampiabrailei.ro`,
Romanian only. There is no robots.txt (404) and no notice of a move. Read on 22.12.2026.

## Menu: original → here

Finanțări comes first because visitors look for calls; the other groups keep their labels and order.

| Original | Here |
|---|---|
| Noutăți | `/noutati`, first in LEADER 2023-2027; the M4/5C erratum is in `/arhiva#anunturi` |
| Acasă: strategy 2014-2020, annexes, notes, financing plans, procurement | `/arhiva#strategia`, `/arhiva#achizitii`; the General Assembly decision is on `/conducere` |
| Economie socială | `/economie-sociala` |
| LEADER 2023-2027: Activități, Plan de bune practici | `/activitati` |
| LEADER: SDL 2023-2027, Planul strategic | `/strategia` |
| LEADER: Calendar apeluri, Informații finanțare FSE | `/calendar`; the FSE+ intervention has its own page |
| LEADER: Apeluri de selecție, Ghiduri de finanțare | `/apeluri`, `/ghiduri-si-formulare` |
| LEADER: Rapoarte de evaluare și contestații | `/rezultate` |
| LEADER: Alte documente emise de GAL | `/rapoarte-de-activitate`; the note on Law 169/2026 is in `/noutati` |
| Despre GAL, Teritoriu | Despre GAL: Prezentare, Conducere, Parteneri, Teritoriu |
| Finanțări: Active, Inactive (7 pages) | `/apeluri`, and one page per intervention under `/interventii/`; two calls of one intervention share a page |
| Anunțuri, Arhivă | `/arhiva`, with links to the official pages of each measure |
| Rapoarte: Evaluare, Selecție | links to the official pages; Contestație is part of `/rezultate` |
| Contact | `/contact` |
| Depune proiect | the yellow button, `gal.afir.ro` |

## Open placeholders ("De completat")

- results of the two social services calls and of the first energy call
- final report for the September 2026 call on non-agricultural businesses
- guide, launch notice and forms for FSE1; FSE+ calendar for 2027
- guide and forms for inter-territorial cooperation (L708)
- financing plan of the 2023-2027 strategy
- meeting programme for 2027
- current members of the board, founding year, Facebook address
- results of the social economy project

## Where official documents differ

- Partnership: the home page has the shares of the earlier period. The strategy's table says 70% private and 10% civil society,
  its text 60% and 20%. The difference is the three irrigation organisations. `/parteneri` says so.
- Selected projects: the 2026 activity report says 8 projects and 407.373 euro; the selection reports add up to 7 and 407.282. `/rezultate` shows both.
- Area: 679,21 km² is the total in the strategy's table; 466,51 km² is for the communes only.
- FSE+: 295.059 euro in the strategy, 575.233 euro in the 2026 calendar. The calendar is newer.
- Territory: the 2023 consultation page lists five communes; the strategy and the 2026 report add Însurăței.
- Interventions carry different numbers in different documents, so pages use names and L-codes.
- Hours: 7:30-15:30 on the contact page, 11:30-15:30 for call information in the notices. Both are shown, labelled.

## Updating

- `content/globals/calendar.json`: the newest calendar, and `checked`, the day the official pages were last read.
- `content/calls/`: one file per call. "Deschis", "Se deschide" and "Închis" are worked out in the browser (09:00 to 23:59, Romanian time).
- `content/interventions/`: conditions and the document set of the latest call. `docs[0]` must be the guide.
- `content/globals/header.json` feeds the menu, the footer columns and the list beside each page.

## For the next site

- A table with four or more columns hides its last figures on a phone, even with a shadow at the edge. `.table--stack`
  shows each row as a label and value list; the ARIA roles keep it a table for screen readers.
- Say on the home page which calls have no published result, or the results table looks complete when it is not.
- A menu item can lead to pages that its parent page does not link: the six changes to the 2018 calendar are linked one by one.
- A grid column that holds a linked photo needs `minmax(0, 1fr)`: if the photo does not load, its alt text and size push the page wide.
- Seven menu items and a button need about 1200 px. Below that this site uses the phone list (breakpoint changed in `site-menu.css`).
- Do not name applicants whose projects were rejected; give the numbers and link the report.
- Figures in a report may not match the sum of the individual reports. Add them up.
- Selector `.list li` also hits lists nested inside; use `.list > li`.
