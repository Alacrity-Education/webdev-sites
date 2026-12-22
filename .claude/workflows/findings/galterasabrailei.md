# galterasabrailei

Asociația Grupul de Acțiune Locală „Terasa Brăilei”, județul Brăila. Official website: `www.galterasabrailei.ro`.
It has no robots.txt. Checked 22.12.2026.

## Menu: original → here

| Original | Here |
| --- | --- |
| Acasă (18 documents: SDL 2014–2020, annexes, amendments, evaluation, purchases) | Acasă is a plain link; the documents are in Despre GAL → `/documente-sdl` |
| Despre GAL: Prezentare, Conducere, Teritoriu | same names, own pages |
| Despre GAL: Activități (no page) | LEADER 2023–2027 → `/activitati` |
| Despre GAL: Arhivă | `/arhiva`, links to the official pages, same groups |
| LEADER 2023–2027: Activități, SDL + Planul strategic, Calendar apeluri, Apeluri de selecție, Rapoarte de evaluare și contestații, Informații finanțare FSE, Plan de bune practici, Alte documente | same names, own pages; calls come first |
| LEADER: Ghiduri de finanțare, Informații generale (no pages) | `/ghiduri-de-finantare` gathers the guides; general information is on `/sdl-2023-2027` |
| Finanțări active / inactive | one page per intervention, with all its calls; the status is worked out from the dates |
| Anunțuri and Noutăți | one group: `/anunturi`, `/noutati` |
| Rapoarte: Evaluare, Selecție, Contestații (no page) | `/rapoarte`; Contestații opens the appeals section of `/rapoarte-evaluare-contestatii` |
| Contact | `/contact` |
| Depune proiect (gal.afir.ro) | the highlighted button |

## Open placeholders ("De completat")

- exact launch days for the 2027 calls (the calendar gives only the quarter)
- FSE+: announcement, guide, evaluation procedure, reports, list of projects
- call 5 of 2026 (Servicii sociale): announcement, with dates and the maximum per project
- results of the first calls for interventions 2 and 5; final note for intervention 3
- guide for intervention 6 (cooperation)
- total value of the selected projects, confirmed
- programme of meetings for 2027
- address of the Facebook page

## Where official documents differ

- partnership: 44,45 / 44,44 / 11,11% in the older text; 38 members, 68,43 / 23,68 / 7,89% in the 2023–2027 strategy (used)
- value of the nine selected projects: 591.500 euro in the 2026 annual report; the selection reports add up to 491.500 euro (both shown)
- FSE+: 395.004 euro in the strategy, 675.178 euro in the 2026 calendar (both shown)
- intervention 4: the 2027 calendar leaves 150.000 of 200.000 euro, the selection report shows 100.000 euro selected (calendar figure used, with its date)
- hours: 07:00–15:00 on the contact page, 07:00–11:00 for questions in the call announcements (both shown)

## For the next site

- Content: `content/interventions/` (one file per intervention, with its calls and documents), `content/globals/` (menu, projects, news, localities), `content/pages/` (blocks; `view` names a component in `src/components/views.tsx`).
- After an update, change `CHECKED` in `src/lib/content.ts`. A new call with `start` and `end` appears on the home page by itself while it is open.
- The map is traced from the GAL's own map: mask by colour, one label per locality, `potrace`. No outside map data was needed.
- The CMS code is removed; `src/payload-types.ts` is a small stub for `src/data/index.ts`, and `tsc` reports no errors.
- The scratchpad folder is shared by all agents of a batch: work in a folder with the site's name.
- `crawl.mjs` only counts external links. Request each one too (HEAD, one per second): a closing bracket had ended up inside one address, from `([title](address))` in the text.
- Follow the redirects of links to other institutions. `pndr.ro` no longer leads to the programme's website, so the footer has only its logo, without a link.
