# centrulculturaldeva: findings

Site: Centrul Cultural „Drăgan Muntean” Deva, Romanian only (the original has one language).
Source: https://www.centrulculturaldeva.ro/ , read on 22 December 2026. robots.txt allows all robots, no crawl delay.

## Original menu and where each item went

| Original item | Here |
|---|---|
| Acasă | `/` |
| Despre Noi | Despre Noi ▾ `/despre-noi` |
| Face of Dance 2026 | Festivaluri ▾ `/festivaluri/face-of-dance` |
| STELELE CETĂŢII – 2026 | Festivaluri ▾ `/festivaluri/stelele-cetatii` |
| DEVA MUSIC STAR 2026 | Festivaluri ▾ `/festivaluri/deva-music-star` |
| LIVIU OROS 2026 | Festivaluri ▾ `/festivaluri/liviu-oros` |
| Evenimente | Evenimente ▾ `/evenimente` |
| Tarife | `/tarife`, now with the two request forms |
| Contact | `/contact` |
| Sidebar: Legislație | Despre Noi ▾ `/informatii-publice#legislatie` |
| Sidebar: Conducere | Despre Noi ▾ `/conducere` |
| Sidebar, Organizare: the regulations, Organigrama, Statul de Funcții, Codul de Conduită | Despre Noi ▾ Organizare, links to the official documents |
| Sidebar, Organizare: Agenda Culturală | Evenimente ▾ `/evenimente#agenda` |
| Sidebar, Organizare: Secții / Compartimente | Despre Noi ▾ `/conducere#compartimente` |
| Sidebar, Organizare: Informare privind prelucrarea datelor personale | Despre Noi ▾ Organizare, link to the official page |
| Sidebar, INFORMAȚII PUBLICE: Buget, Bilanțuri, Declarații, SNA | Informații publice ▾ |
| Sidebar: Legături Utile | `/contact#legaturi-utile` |
| Contact form | An e-mail link |

New: the group label „Festivaluri” (nine items in the bar became seven), its overview page, and `/formatii-si-cursuri`, made from the official event notices.

## Open placeholders (yellow „De completat” on the pages)

- Opening hours of the office and the box office
- Dates of the 2027 festival editions
- Where a hall request is handed in and how long the answer takes
- Photographs of the halls, stage dimensions, sound and light equipment, wheelchair access
- Schedule for ProScenium, for the Roma music and dance group, for „Florile dorului” and the folk dance circle

## Differences between official pages, and what was used

- Stelele Cetății: the page heading says 2025, the text and rules say 24–25 October 2026. 2026 used.
- Epigramissima: edition V on the page, VI in the rules. The edition number is left out.
- Liviu Oros: „Internațional” on Despre Noi, „Național” on the 2026 page and in the rules. „Național” used.
- The agenda table has 71 events; six more from the event notices were added, without „Organizat”/„Găzduit”.
- The downloadable file under „Agenda culturală 2026” is the 2024 agenda, so it is not linked.
- The large hall is given as 550 seats; the published seating plan has 576 places when the boxes are counted (535 without). 550 is shown: it is the figure in the official management specification (`uploads/2018/01/caiet-obiective.pdf`), which also gives 115 for the small hall.
- Office hours are not published. The only hint is the Violoncellissimo notice: invitations could be collected Monday to Friday, 09:00–16:00. It is shown on that event only.
- Useful links: the county library link goes to its home page, and Palatul Copiilor uses its `http://` address, because those are the ones that open.
- „Falutul Fermecat” corrected to „Flautul Fermecat”.

## How this branch is built

The template's CMS layer and blocks were deleted; plain React and one stylesheet, 0 `tsc` errors.

| To change | Edit |
|---|---|
| Menu, footer groups, contact details, documents, laws | `src/site/facts.ts` |
| An event | `content/events/<date>-<slug>.json` |
| Agenda list | `content/globals/agenda.json` |
| Festivals | `src/site/festivals.ts` |
| Colours, type, layout | `src/site/site.css` |

- One root layout in `src/app/`, so `not-found.tsx` becomes `out/404.html` with no config change.
- `EventGroups` in `src/site/components/Events.tsx` splits announced and past events in the browser. A new event file with a future date appears under „Urmează” by itself. Change `CHECKED` in `facts.ts` when the official site is read again.
- `SeatPlan.tsx` draws the two halls from rows and seat counts; reusable for any hall.
- The hero joins the photo to a flat background: sample the photo's corner colour and fade between them.
- Photos and posters are linked. The only copied pictures are the emblem cut from the logo (`public/sigla.png`) and the favicon made from it.

## For the next site

- Event notices are written before the event. For past events write „au fost anunțați”, not that it happened that way.
- The phone menu button is wider when it says „Închide” than „Meniu”. Give it a fixed width, or the name beside it can wrap when the menu opens.
- `crawl.mjs` does not open links to other websites. Request each once, slowly.
- Posters carry facts missing from the text (place, how to get in), but also mobile numbers and children. Posters with either are not used: Paula Seling, Regal Vienez, Riff, the Roma dance preselection, „Îmbucură-te, om bun”.
- `crawl.mjs` asks for linked photos three at a time. For a limit of one request per second, run a copy that takes one at a time and waits.
- Overpass answered 406, so there is no drawn map; the address links to a map service.
