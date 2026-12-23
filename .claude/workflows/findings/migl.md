# migl: findings

Site: https://migl.webdev.alacrity.ro, branch `site/migl`. Source: https://migl.ro, read on 22 December 2026. One language, Romanian. 32 pages, 7 museum sections, 12 event pages and the 404 page.

## Reading the source

- The menu is a page of its own, made of pictures: read the labels from the pictures and the addresses from the links.
- The text here uses ș and ț with comma below.
- Some menu items are named as placeholders here instead of being linked.
- Current prices and hours are also in a scanned county council decision (PDF, pages 37 and 38). Read the scan, including its free-entry rules.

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
| Expoziții | Expoziții: the current ones first, then the archive as a link |
| Colecții, 15 items | Colecții, same order, one page each |
| Servicii | The highlighted button, Program și bilete |
| Revista Danubius, Editura | Despre noi > Publicații, external links |
| Declarații avere – interese | `/interes-public#declaratii` |

## Sources used

- Season dates: 1 April – 25 October and 28 October – March, as on most pages. For 26 and 27 October the site claims nothing.
- Casa Colecțiilor: Wednesday to Sunday, number 64.
- Free entry on the last Sunday of the month: from the county council decision, listed with a link to it.
- Hortensia Papadat-Bengescu event: 5 December. Ambient cotidian opening: 26 August.
- Head of the museum: "Manager", as in the announcement of July 2026.
- Photographers' name: Maksay, as on the 2026 pages.
- Annex of Casa Cuza Vodă: 2003, from the section page.
- Phone numbers for Suhurlui and Ivești: the Contact page.
- "Arheologia de la înălțime" (11–13 June 2026) is shown as past.
- The page of the 18 December 2026 festival speaks of the announced programme.

## Questions for the museum

- Is the museum open on 25–26 December, 1–2 January and 26–27 October?
- When do the temporary exhibitions end?
- How are guided visits booked, and is there wheelchair access and parking?
- Who was Paul Păltănea, and when did the museum take his name?
- Who is in the management team, and what are the audience hours? Which programmes and strategies should be shown?
- What is this year's education programme, and who takes bookings?
- How does one file an information request or a petition, and how can one donate an object?
- What is the state of the works at Casa „Costache Negri”, and what follows at Domnească 25?
- How should the stamp collection be described?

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

- `legislatie.just.ro` answers 403 to scripts. The six addresses are the ones the museum links; open them in a browser to check them.
- `src/site/hours.ts` handles two seasons, legal holidays and days with unpublished hours. It never says "open" for a day the museum has not confirmed.
- `SiteMenu.tsx` here marks only the closest matching group. The shared version marks two groups when an event is also listed under Expoziții.
- In the header, give `.sm-top` the full height of the bar at 1024 px and up. Otherwise the panel opens inside the bar.
- Resized pictures with `srcset` can stay blank in full-page screenshots even after `decode()`. Scroll to them and capture the viewport.
- `crawl.mjs` asks for three linked photos at once. For a site limited to one request per second, run a copy that waits between them.

## Fixes after the independent check, 22 December 2026

- The card (`Card` in `src/site/ui.tsx`) sent an empty `alt` although every media file has a description. It now uses that description. The picture is outside the link, so link names did not change. Only the coat of arms keeps `alt=""`.
