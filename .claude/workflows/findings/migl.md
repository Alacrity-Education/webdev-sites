# migl: findings

Site: https://migl.webdev.alacrity.ro, branch `site/migl`. Source: https://migl.ro, read on 22 December 2026. One language, Romanian. 32 pages, 7 museum sections, 12 event pages and the 404 page.

## Reading the source

- The home page is a frameset. The menu is its own page of image buttons: labels were read from the pictures, addresses from the links.
- Pages use ISO-8859 encodings and ş/ţ with cedilla. The text here uses ș and ț with comma below.
- All 157 menu links answer. Several pages hold only "În lucru": they are named as placeholders here instead of being linked.
- Current prices and hours are also in a scanned county council decision (PDF, pages 37 and 38). Look at the scan: it has one free-entry rule that the Servicii page does not list.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi: Legislație, Conducere, Organizare, Programe și strategii | Despre noi > Organizare și conducere (`/despre-noi/organizare`, `#legislatie`) |
| Despre noi: Rapoarte și studii; Rapoarte MIGL | Interes public > Rapoarte MIGL (`/interes-public#rapoarte`) |
| Despre noi: Carieră | Despre noi > Carieră (`/interes-public/anunturi#cariera`) |
| Despre noi: Istoric; Istoric (second button) | Despre noi > Istoric, written from the museum's own 2009 history page and its regulation |
| Despre noi: Educație; Acord de parteneriat | Despre noi > Educație |
| Interes public, 12 items | Interes public, one page with sections: solicitare, buget, declarații, date personale, rapoarte |
| Achiziții publice, 3 items | Interes public > Achiziții publice |
| Transparența decizională, Integritatea instituțională | Interes public > Achiziții și integritate |
| Centrul de resurse bibliografice | Interes public, external link |
| Contact | Contact |
| Anunțuri | Interes public > Anunțuri |
| Anul Alexandru Ioan I Cuza, 17 items | Evenimente > `/anul-alexandru-ioan-i-cuza`, every item linked to the official page |
| Campania Donați trecutul pentru viitor | Evenimente > Proiecte (`/proiecte#donati-trecutul`) |
| Eveniment, about 50 items and four archives | `/evenimente`: all of 2026 and 2025, 11 of them with their own page here; archives and agenda as links |
| Saloane literare | `/evenimente#saloane-literare` |
| Carnet cultural | Merged into `/sectii` and `/expozitii`, which show the same overview |
| Exponatul lunii, 12 years | `/exponatul-lunii` |
| Proiect Costache Negri, Proiecte AFCN, Proiecte I.N.C. | `/proiecte` |
| Agenda, 2009–2020 | `/evenimente`, "Agenda muzeului" |
| Secții, 7 items | Secții, same names and order |
| Expoziții | Expoziții: the current ones first, then the old archive as a link |
| Colecții, 15 items | Colecții, same order, one page each |
| Servicii | The highlighted button, Program și bilete |
| Revista Danubius, Editura | Despre noi > Publicații, external links |
| Declarații avere – interese | `/interes-public#declaratii` |

## Differences between official pages, and what was used

- Season dates: most pages say 1 April – 25 October and 28 October – March; the decision says April–October and November–March. The first is used. For 26 and 27 October the site claims nothing.
- Casa Colecțiilor: the 2025 reopening release says Monday to Friday. Every current page says Wednesday to Sunday, which is used. The number is 64 (one event page says 68).
- Free entry on the last Sunday of the month is only in the decision. It is listed, with a link to it.
- Hortensia Papadat-Bengescu event: 3 December in the header, 5 December in the text and on the poster. 5 December is used.
- Ambient cotidian opening: 25 August in the text, 26 August in the header and on the poster. 26 August is used.
- Annex of Casa Cuza Vodă: 2003 on the section page, 2004 on the 2009 history page. 2003 is used.
- Older section pages give other phone numbers for Suhurlui and Ivești. The Contact page is used.
- "Arheologia de la înălțime" is still in the list of current exhibitions, but its own page gives 11–13 June 2026. It is shown as past.

## Open placeholders

Opening on 25–26 December and 1–2 January, and on 26–27 October; end dates of the temporary exhibitions; guided visits, wheelchair access and parking; who Paul Păltănea was and when the museum took his name; management team and audience hours; programmes and strategies; the year's education programme and booking contact; how to file an information request or a petition; how to donate an object today; the state of works at Casa „Costache Negri”; what follows at Domnească 25; a description of the stamp collection.

## Where to change what

| To change | Edit |
| --- | --- |
| Prices, free entry, phones, date of last check | `content/globals/museum.json` |
| Opening hours and the "open now" rules | `src/site/hours.ts` |
| Menu and footer | `content/globals/header.json` |
| A museum section | `content/sections/` |
| A page, an event | `content/pages/`, `content/events/` (an event without `body` is a line linked to its source) |
| "No upcoming event" note | `content/pages/home.json`, `content/pages/evenimente.json` |

## Pictures

- 107 pictures are linked from migl.ro. 14 photographs were 0.9–2.2 MB, so resized copies are in `public/images/`, with their source page in `content/media/`.
- The museum's own `_mic` and `_2` thumbnails are 400–750 px wide: enough for a three-column gallery.
- Left out: posters and event photos with recognisable children.
- `public/stema.webp` is the published arms, enlarged for sharp screens. The gold vessel is drawn from the photo of "Hora de la Berești", which is also in the arms.

## For the next site

- `src/site/hours.ts` handles two seasons, legal holidays and days with unpublished hours. It never says "open" for a day the museum has not confirmed.
- `SiteMenu.tsx` here marks only the closest matching group. The shared version marks two groups when an event is also listed under Expoziții.
- In the header, give `.sm-top` the full height of the bar at 1024 px and up. Otherwise the panel opens inside the bar.
- Resized pictures with `srcset` can stay blank in full-page screenshots even after `decode()`. Scroll to them and capture the viewport.
- `crawl.mjs` asks for three linked photos at once. For a site limited to one request per second, run a copy that waits between them.
