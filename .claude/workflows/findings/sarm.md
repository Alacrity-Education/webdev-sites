# sarm: findings

Site: https://sarm.webdev.alacrity.ro, branch `site/sarm`. Source: https://www.sarm.ro, read on 22 December 2026.
24 pages and the 404 page. Romanian only, like the original.

## The original menu and where each item went

Some menu items became a section built from facts found elsewhere on the official site, or a "De completat de SARM" box.

| Original group | Item | Here |
| --- | --- | --- |
| Despre SARM | Prezentare, Organizare, Membri, Contact | `/despre`, `/organizare`, `/membri`, `/contact` |
| | Istoric | `/istoric`, from the 2013 presentation (PDF) and the announcements |
| Actiuni | Perseide | `/perseide`, from the event pages |
| | Euro-Eclipsa 99 | `/expeditii#euro-eclipsa-99` |
| | Astrofoto | `/astrofoto` |
| | Conferinta Nationala, IMC | `/conferinte`, `/conferinte#imc` |
| | Alte | `/alte-actiuni`, with the older announcements as external links |
| Comisii tehnice | 5 items | `/organizare#comisii` |
| Meteori | Info-news, Instruire, Rapoarte, Retea observare | sections of `/meteori`; Info-news is a placeholder |
| Astronomie | Generala, Stele variabile, Deep-Sky, Comete, Evenimente 2006 | `/astronomie`; Stele variabile, Deep-Sky and Comete are one placeholder |
| Galerie foto | 8 themes | `/galerie`; themes without photos are one placeholder |
| Publicatii | Noi si cerul | `/noi-si-cerul` (magazine and TV show) |
| | Bolidul | `/bolidul`, issues link to the official PDFs |
| | Ghid meteori, Brosuri, Antologie | `/publicatii` |
| Cosmopoezie | direct link | `/cosmopoezie` |
| Traditii | Credintele taranului roman | `/traditii` |
| Astroshop | | placeholder on `/sustineti` |
| Societatea civila | | `/despre#societatea-civila` |

Added, from the announcements on the original front page: `/evenimente`, `/patagonia-2027`, `/vara-la-stele`, `/runcu-stone`, `/expeditii`.
11 groups became 6: Meteori with Astronomie, Cosmopoezie with Traditii, the commissions and civic work under Despre SARM.

## Questions for SARM

- What are the dates, prices and forms of the 2027 camps?
- Can SARM send details of Canare, Orionide and Geminide 2026 and of Orionide and Leonide 2025? They are shown as announced.
- Who is on the council, which branches and commissions are active, how many members are there, and what are the joining steps and fees?
- What are the affiliations after 2013, the office hours, a phone number of the society, the tax code and bank account?
- Which issues of Noi și Cerul, meteor guide, brochures, sky map and Astroshop products should be listed?
- Can SARM send observation reports, active observing points, Info-news and photos of comets, eclipses, occultations, deep sky and zodiacal light?
- When and where was Astrofoto 2012 (7th edition), and what took place at the expeditions of 2017, 2019 and 2024?
- Until which day does the Patagonia 2027 expedition last?

## Sources used

- Founding: the 2013 presentation (constituted on 21 June, legally on 12 July 1993), with a note on `/istoric`.
- Aurora 2025: the event page.
- Patagonia 2027: 1–21 February, with a note on the page.
- Head office: the page "Organizare" (Casa Tineretului), with a request to confirm.

Registration links go to the official pages.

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
