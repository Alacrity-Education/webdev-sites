# initiumcapital

Consultancy for EU funds in Bucharest. Official site: https://initiumcapital.ro/, read on 23 December 2026.
Six pages in Romanian, plain CSS and typed JSON. The code base comes from `site/docontab`; the first screen, blocks and style are new.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Logo (home page) | `/` |
| Despre noi | group: `/despre-noi` |
| - Istoric | `/despre-noi#istoric` |
| - Obiective | `/despre-noi#obiective` |
| Fonduri structurale (also "Servicii" in the footer) | group: `/fonduri-structurale` |
| - Portofoliu clienti | `/portofoliu-clienti` |
| Cariere | `/cariere`, with a link to the firm's own form |
| Contact | `/contact` (header button), with a link to the firm's own form |

## Choices

- First screen: the firm's services as a flow chart, after its principle "Organizarea înseamnă eficiență". It is HTML and CSS, so the text stays readable on a phone, where it becomes a tree. Lists elsewhere use the same line as their only ornament.
- The logo is redrawn as shapes. Its navy and light blue are the site's only colours.
- Texts are written with diacritics and address the visitor with "dumneavoastră" everywhere.
- `content/globals/portfolio.json` holds the 26 projects. The home page counts them from there, so it always agrees with the portfolio page. Every programme heading has its years.
- The "200 de proiecte" and "5 ani" stand with the year of that presentation, 2012, only on `/despre-noi`.
- The notice of the firm's own EU-funded project is copied word for word beside its picture, which is linked from the official site.
- The address opens a map search, not a confirmed point.

## Placeholders and questions for the firm

- Which e-mail address should be published?
- Opening hours? Tax code and registration number?
- Which funding programmes do you advise on now?
- Projects after 2010?
- Do you find parts ("piese") or markets ("piețe") for your clients' products? The sentence is left out until then.
- Photographs of the team and office?

## For the next site

- Check with `ss -ltnp` or ask the system for a free port before `serve.mjs`: a port taken by another site answers normally, and the screenshots then show that site.
- `**bold**` in `Md.tsx` cannot contain a link. Close the bold before the link.
- A single-column grid with a photo needs `grid-template-columns: minmax(0, 1fr)`. `min-width: 0` on the children alone let the page grow to 558 px at 320 px when the photo was blocked. Take full screenshots with `PHOTOS=off` at 320 px and compare their width.
- The menu's 3 px line under the current item needs the same line, transparent, above it. Otherwise the labels stand higher than the phone number and the button.
