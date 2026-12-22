# comanaparc: Parcul Natural Comana

Official website: https://comanaparc.wixsite.com/parc-comana (Romanian only). Read on 22 December 2026.

## Original menu and where each item went

| Original item | Here |
| --- | --- |
| Acasă | `/` (logo). The "Despre noi" section became the group **Despre noi** and `/despre` |
| Echipa | `/echipa`, in Despre noi (the bar would have had nine items) |
| Planuri: Plan de management, Strategie de vizitare | `/planuri`, same group; the monitoring plan from the home page was added |
| Utile: Întrebări frecvente | `/intrebari-frecvente` |
| Utile: Tarife și servicii | `/tarife` |
| Utile: Documente necesare, Model cerere către parc | `/avize-adeverinte`, `/avize-adeverinte#cerere` |
| Utile: Informații de interes public, Buget și situații anuale, Legislație | `/informatii-publice`, `#buget`, `#legislatie` |
| Utile: Plată bilet de vizitare | `/plata-bilet`, also the button in the bar |
| Utile: Anunțuri | `/anunturi` (13 notices, each linked to the official one with its attachments) |
| Proiecte: six projects | `/proiecte`, one section each |
| Calendar | `/calendar` |
| Hărți | `/harti`, plus `/trasee` and the official interactive map; now a group |
| Contact | `/contact` |
| Altele: Galerie, Carieră, Bibliotecă virtuală | `/galerie`, `/cariera`, `/biblioteca-virtuala` |
| Altele: Parteneri | `/proiecte#parteneri`, the partners named in the project documents |
| Tour offers page (outside the menu) | `/tururi-ghidate` |
| Declarations of assets, CV, individual guides' leaflets, competition results | Links to the official pages; these files are about individual people |

## Open placeholders

- Length and duration of the trails Crucea de piatră and Poiana Brigadierului; the course of Poiana Brigadierului.
- Length, duration and description of Poteca Gurbanului, which is on the tourist map but not in the table of trails.
- Present state of the trails, parking, toilets.
- Names for three posts: legal adviser, environmental education, biologist.
- Current partners of the park; description and period of the Green management project.
- Group and school camp prices; booking terms for tours.
- Which public desk hours are valid. The home page version is shown (Mon–Thu 10–16, Fri 10–13); the FAQ says 10–15 and 10–12.
- Which of the two fees (50 and 250 lei) for collecting plants and animals applies to whom.
- Bus operators and timetable; whether trains run to Comana now.
- Photo authors.

## Choices between official sources

- Visit fee: the March 2025 list (10 lei per person per week on land, 20 lei per day on water), not the older amounts on other pages.
- Species counts: home page. Area: 24,963 ha, from the management plan.
- RANGER budget: the closing press release (2015), not the launch one (2012).
- Bank account: the one on the payment page. Its check digits are valid.

## Useful for other sites

- Wix photos: `<file>/v1/fill/w_1600,h_1067,al_c,q_80/name.jpg` gives a resized, centre-cropped copy, so large originals can still be linked. A wider ratio also cuts off a printed date.
- `static.wixstatic.com` and `filesusr.com` have no `robots.txt`; they answer 403 for every address that does not exist, while real files load normally.
- The park publishes its boundary and zones as shapefiles (Stereo 70). `ogr2ogr -skipfailures`, a Douglas-Peucker simplification and one small SVG in `public/harta/` gave a clean map without any map service.
- Names on a map this wide do not all fit at 375 px: `ParkMap.tsx` hides the crowded ones in the whole-park view and moves the ones at the edges inwards. Check every view of a map at phone width.
- The three bicycle leaflets are not linked; their facts are on `/tururi-ghidate`.
- The trails were traced from the tourist map in the visiting strategy, after fitting that map to the published boundary (median error about 20 m). The published GPX of one trail and the published lengths of the others agree with the result.
- Place names on the map are HTML placed in percentages over the SVG, so they keep their size on phones and when the view changes.
- `thead { position: absolute }` made the page wider than a 320 px screen. `display: none` with labels in the cells does not.
- `shot.mjs` can leave one gallery photo blank although it loads; a plain viewport screenshot shows it.

## Fixes after the independent check, 22 December 2026

- Visit fee on land: the PDF list of March 2025 says 10 lei a week, the official FAQ 10 lei a day. `/tarife`, `/intrebari-frecvente` and the home page name the list and give the other figure; `/plata-bilet` names the list.
- The home page gave the office hours without the note that `/contact` had. It now has both versions.
