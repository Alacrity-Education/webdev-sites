# scoaladeartebotosani

Școala Populară de Arte „George Enescu” Botoșani, under Consiliul Județean Botoșani. Source read on
22 December 2026: https://scoaladeartebotosani.ro/ (`robots.txt` allows the public pages). Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/`, through the logo |
| Acasă ▸ Despre noi | `/despre` |
| … ▸ Legislație | `/organizare#legislatie` |
| … ▸ Conducere, Cadre didactice | `/cadre-didactice` |
| … ▸ Organizare ▸ Plan școlarizare, organigramă, stat de funcții 2026 | `/organizare#plan-de-scolarizare`, `#organigrama` |
| … ▸ Organizare ▸ Taxe școlare 2026 | `/taxe` |
| … ▸ Organizare ▸ Regulament intern | `/organizare#regulament-intern` |
| … ▸ Organizare ▸ Organigrama 2023 | not carried over; the 2026 one is used |
| Secții la sediu ▸ 16 sections, each with its teachers | `/sectii-la-sediu` and one page each, `/sectii/<name>`; the teachers are on the section's page |
| Secții externe ▸ 13 sections, each with its teacher | `/sectii-externe` and one page each. The two sections in Adășeni are not in the 2026–2027 plan: a note on `/sectii-externe` links to their official pages |
| Informații publice ▸ all items | `/informatii-publice`, one part each |
| Transparență, Integritate | `/transparenta`, one part each |
| Cariere | `/cariere`, now the last item under Informații publice |
| Proiecte ▸ culturale, educaționale – voluntariat | `/proiecte#culturale`, `/proiecte#educationale` |
| Media – galerii ▸ foto, video | `/galerii#foto`, `/galerii#video`; joined with Proiecte as "Proiecte și media" |
| Admitere 2026-2027 | `/admitere`, the highlighted button; results are linked, not copied |
| Contact | `/contact` |

Added from the newest documents: Icoane – Silișcani, Ceramică, Teatru folcloric – Vârfu Câmpului.

## Questions for the school (placeholders on the pages)

- When is the next admission session, what is the timetable, what are the addresses of the sections in the county, and in which village does the ceramics section work?
- What is the fee for: ansamblu coral, ansamblu instrumental, educație financiară, muzică instrumentală Dorohoi, icoane, ceramică, teatru folcloric?
- Who coordinates the folk theatre section?
- Can the school send presentations of Alina Călinescu, Ștefania Puiu, Veronica Bota, Ionuț Manta, Florin Vecliuc, Angela Hreniuc, Ioan Cașcaval, Raluca Andronache, Ionela Pînzariu and Lăcrămioara Todireanu?
- Can it send the ROF, bilanțuri contabile, other standard forms, the data-protection notice, and documents for public consultation and adopted acts?
- What are the postal code and the social media accounts?

## Sources used

- Teachers: the list dated 17 September 2026.
- Sections: the 2026–2027 plan.
- Counting: the plan has 17 + 15 disciplines. Here there are 16 + 14 sections, because pictură and grafică share a page, as in the original menu, and so do the two dance classes in Dorohoi.
- Hours: 07:00–20:00 (contact page), 8:00–20:00 for lessons (regulation), 8:00–15:00 for enrolment. All three are shown with what they mean.
- Founding: 1968/1969, from the painting section's page and the anniversaries.
- Village names follow the plan.
- Dans modern Dorohoi and actorie Dorohoi show 700 lei, the fee of the discipline: they are not among the exempt sections.

## Images

- Linked: `content/media/21`–`28`. Changed copies: `1`–`14`; `source` names the original.
- Photos with young people were cropped to hands and instruments (pian, chitară, saxofoane, lână), so no face is left. Name cards were cropped out of the carving photo.
- `public/enescu.svg` was traced with potrace from the school's logo. It is the logo, the hero, the 404 drawing and the share image.
- Not used: stage and group photos. Only the school's contacts are shown.

## For the next site

- Cropping to hands and instruments gives good section photos when every original shows pupils.
- `content/sections/*.json` feeds the tables, the section pages and the staff list, so a teacher is changed in one place.
- `SiteMenu` with seven items and a button needs about 1240 px, and the smaller type up to 1376 px. The two breakpoints in `src/Header/site-menu.css` are at 1248 px. The menu test looks only at 1440, 1024 and 375 px, so it missed the "Admitere" button leaving the screen at 1200–1219 and 1313–1337 px: when a breakpoint moves, check the widths just above it.
- A teacher without a page of their own may be presented on the section's page (Corni, Darabani). Read both before writing a placeholder.
- `DocSections` in `src/site/blocks.tsx`: a public-interest page with a sticky list of parts and one row per document.
