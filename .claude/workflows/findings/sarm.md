# sarm: findings

Site: https://sarm.webdev.alacrity.ro, branch `site/sarm`. Source: https://www.sarm.ro, read on 22 December 2026.
24 pages and the 404 page. Romanian only, like the original.

## The original menu and where each item went

Some items of the original menu have no page yet. They became a section built from facts found elsewhere on the
official site, or a "De completat de SARM" box.

| Original group | Item | Here |
| --- | --- | --- |
| Despre SARM | Prezentare, Organizare, Membri, Contact | `/despre`, `/organizare`, `/membri`, `/contact` |
| | Istoric (no page) | `/istoric`, from the 2013 presentation (PDF) and the announcements |
| Actiuni | Perseide (no page) | `/perseide`, from the event pages |
| | Euro-Eclipsa 99 (no page) | `/expeditii#euro-eclipsa-99` |
| | Astrofoto | `/astrofoto` |
| | Conferinta Nationala, IMC (no pages) | `/conferinte`, `/conferinte#imc` |
| | Alte (no page) | `/alte-actiuni`, with the older announcements as external links |
| Comisii tehnice | 5 items (no pages) | `/organizare#comisii` |
| Meteori | Info-news, Instruire, Rapoarte, Retea observare (no pages) | sections of `/meteori`; Info-news is a placeholder |
| Astronomie | Generala, Stele variabile, Deep-Sky, Comete, Evenimente 2006 (no pages) | `/astronomie`; Stele variabile, Deep-Sky and Comete are one placeholder |
| Galerie foto | 8 themes (no pages) | `/galerie`; themes without photos are one placeholder |
| Publicatii | Noi si cerul | `/noi-si-cerul` (magazine and TV show) |
| | Bolidul | `/bolidul`, issues link to the official PDFs |
| | Ghid meteori, Brosuri, Antologie (no pages) | `/publicatii` |
| Cosmopoezie | direct link | `/cosmopoezie` |
| Traditii | Credintele taranului roman | `/traditii` |
| Astroshop | empty | placeholder on `/sustineti` |
| Societatea civila | empty | `/despre#societatea-civila` |

Added, from the announcements on the original front page: `/evenimente`, `/patagonia-2027`, `/vara-la-stele`, `/runcu-stone`, `/expeditii`.
11 groups became 6: Meteori with Astronomie, Cosmopoezie with Traditii, the commissions and civic work under Despre SARM.

## Open placeholders

- 2027 camps: dates, prices, forms. On 22 December 2026 only Patagonia (1–21 February 2027) was upcoming.
- Canare, Orionide and Geminide 2026, Orionide and Leonide 2025: announced in the calendar, no details published. Shown as such, not as held.
- Current council (the last published one is 2009–2013), active branches and commissions, number of members, joining steps and fees.
- Affiliations after 2013, office hours, a phone number of the society, tax code and bank account.
- Issues of the magazine Noi și Cerul, meteor guide, brochures, sky map, Astroshop products.
- Observation reports, active observing points, Info-news, photos for comets, eclipses, occultations, deep sky, zodiacal light.
- Astrofoto 2012 (7th edition): date and place.
- Expeditions of 2017, 2019 and 2024: only the country and year are published.

## Where official pages disagree

- Founding: "Prezentare" says 13 July 1993; the 2013 presentation says 21 June (constituted) and 12 July 1993 (legally). The newer one is used and the difference is noted on `/istoric`.
- Aurora 2025: the calendar says 20 September – 3 October, the event page 28 September – 8 October. The event page is used.
- Patagonia 2027: announced as 1–21 February, the daily programme ends on 22 February. Noted on the page.
- Head office: only the page "Organizare" gives the street address (Casa Tineretului). Shown, with a request to confirm.

Personal phone numbers and personal e-mail addresses are left out. Registration links go to the official pages.

## Where to change what

| To change | Edit |
| --- | --- |
| Events | `content/events/<date>-<slug>.json`; `announcedOnly` for those without details |
| Menu and footer columns | `content/globals/header.json` |
| Addresses, e-mail, logo | `content/globals/society.json` |
| Pages | `content/pages/<slug>.json`; block shapes in `src/sarm/types.ts` |

## For the next site

- Status of an event ("Începe peste 41 de zile", "Se desfășoară acum", "Încheiat") is computed in the browser: `src/sarm/Events.tsx` uses `useNow` and is short enough to copy. The front page moves to the next event on its own.
- When the largest published photos are about 960 px wide, put the hero photo beside a flat panel (7/12 of the width) instead of behind the text. It stays sharp at 1440 px and needs no dark overlay.
- For screenshots, answer requests for linked photos from local copies with Playwright's `context.route`. It is faster and does not load the source site again on every run.
- `crawl.mjs` fetches linked photos three at a time. For a source with a low request rate, run a copy that takes one at a time with a pause.
- A media record may have `focus` (an `object-position`) for photos that lose their subject when cropped.
- Six menu groups and a button fit at 1024 px only with a smaller logo and tighter padding (see `globals.css`).
- Open every external link and read what comes back, not only the status code: check that the page has the content its label promises (a "PDF" may be a page listing the chapters, a gallery may only link to another site).
- Compare every table of past editions with each year's official calendar; two editions of Perseide (2022, 2023) were missing at first.
