# galsiretmoldova

Asociația GAL Siret-Moldova, Lespezi, județul Iași. Official addresses: `galsiretmoldova.ro` (2014–2020)
and `pns.galsiretmoldova.ro` (2023–2027, the current one). robots.txt allows reading on both. Checked 22.12.2026.

## Menu: original → here

| Original (pns) | Here |
|---|---|
| Prezentare: Programul Leader, Teritoriu GAL, Componența parteneriatului, Prezentare GAL, Descrierea complementarității | Prezentare: same five; complementarity is a section of `/prezentare-gal` |
| Informare: Întâlniri de animare, Alte tipuri de întâlniri | `/intalniri-de-animare` |
| Informare: Activități de organizare și co-organizare, Instruirea angajaților și bune practici | `/activitati` |
| Informare: Raport anual de activitate | `/rapoarte-de-activitate` |
| Informare: Alte informări (no entries), Noutăți | `/informare` |
| Strategie: Strategia, Evaluarea, Implicarea comunităților | `/strategia` and its sections |
| Strategie: Organizarea, Echipa GAL, Decizii | own pages |
| Planul de finanțare: planul, evaluare și selecție, conflicte de interese | group in Strategie: `/planul-de-finantare`, `/evaluare-si-selectie` |
| Intervenții FEADR (L708, L804, L805, L806, L808, L809), FSE+ (FSE1) | Intervenții, same two groups, one page each |
| Apeluri: anunțuri, calendar, rapoarte de selecție | Sesiuni de finanțare; `/cum-depui-un-proiect` gathers the submission steps |
| Main site 2014–2020: strategie, apeluri, rapoarte, proiecte, informări, QR4ALL | `/arhiva`, links to the official pages |
| Punți peste 7 sate, gal.afir.ro | external links in Arhivă and Sesiuni |
| Contact | the yellow button |
| Main site items without entries on 22.12.2026: Media, Galerie, Prezentare proiect cooperare, Programul de achiziții (under Proiecte), SM 19.3 QR4ALL | no page of their own; QR4ALL points to the project's activity posts |

## Open placeholders ("De completat")

- working days (only the hours are published)
- meeting calendar and call calendar for 2027
- evaluation plan and report for the 2023–2027 strategy
- evaluation procedure and conflict-of-interest rules for 2023–2027 as separate documents
- launch dates for L708 and FSE1 (calendar: quarter IV 2026)
- final selection reports for L805 and L809, September 2026 calls

## Where official pages differ (newest used)

- office hours: 8–12 on the current site, 12–16 on the older one
- share of women and young partners: 27,59% in the page text, 31,03% in the PDF
- area: 359,09 km² in the strategy, 33.928 ha elsewhere

## For the next site

- `tie()` in `src/components/gal/ui.tsx` keeps "co-organizare" and "11 octombrie" on one line. Use it for headings and captions too, not only for paragraphs.
- Wide tables show a shadow at the edge on phones (`.table` in `globals.css`), so visitors see that more columns follow.
- In the published financing plan the FEADR part (1.360.358 euro) contains both management sums, including the one worked out from FSE+. Add up every table before publishing it.
- Content shapes are typed in `src/components/gal/content.ts`. Calls, interventions and news are separate folders
  in `content/`; "Deschis/Închis" is worked out in the browser from the call's dates, so it does not go stale.
- After changing calls or reports, update `CHECKED` in `src/blocks/gal/Calls.tsx`.
- The aside beside each page and the footer columns come from `header.json`: change the menu in one place.
- The map is drawn from OpenStreetMap (Overpass, admin boundaries simplified to SVG paths in `territory.ts`); it needs the credit line.
  Clip rivers at the viewBox: `overflow: visible` on the svg makes phones scroll sideways.
- Six dropdowns plus a button need smaller spacing between 1024 and 1240 px.
- `crawl.mjs` asks for linked photos three at a time; use one at a time with a pause for a one-request-per-second limit.

## Fixes after the independent check, 22 December 2026

- Office hours: 8:00–12:00 on the 2023–2027 site, 12:00–16:00 on the 2014–2020 site. `/contact` says so (`hoursNote`).
- Area: 359,09 km² is also the sum of the seven communes. The same official page gives 33.928 ha in its chapter on farmland. Both are on `/teritoriul-gal`.
- Young people and women among the partners: 27,59% on the page and on page 1 of the PDF, 31,03% in the table on page 4 of the same PDF. Both are on `/componenta-parteneriatului`.
- The home page names the financing plan and the annual report behind its figures.
