# bjdb

Biblioteca Județeană „Ion Heliade Rădulescu” Dâmbovița, Târgoviște. Romanian only. Official site: https://www.bjdb.ro
Read on 22 December 2026. `/robots.txt` answers 404, so there are no crawl rules; requests were kept over a second apart.

## Menu

Original menu: Home, Despre noi (with a nested group, Transparență), Publicații editate, Biblioteca digitală (nested groups Cărți, Periodice, Cartofilie), Biblioteca în presă, Resurse pt. bibliotecari, Link-uri utile, Contact. The home page adds boxes: Noutăți, Abonamente, Catalog online, E-books, Animație culturală, Europe Direct, Întreabă bibliotecarul, Erasmus, Platforma adaptivă, CJ Dâmbovița.

New menu, same order and names: Despre noi, Publicații editate, Biblioteca digitală, Biblioteca în presă, Resurse utile, Contact, and one button, Catalog online.

| Original | New place |
| --- | --- |
| Home | the logo |
| Scurt istoric; Secții și filiale; Servicii | `/istoric`; `/sectii`; `/servicii` |
| Transparență, seven entries | `/transparenta`, one `#section` each; RUTI is a link |
| Declarații avere/interese | one link to the official page, no names repeated here |
| Parteneriate; Regulamente. Acte normative; Filiala ANBPR | `/parteneriate`; `/regulamente`; `/anbpr` |
| Biblioteci dâmbovițene | `/biblioteci-dambovitene`: names of places only; contacts stay on the official page |
| Calendar, Curier, Bibliografia Dâmboviței, Bibliografii tematice | four sections of `/publicatii`, every PDF linked |
| Cărți: three bibliophile lists; Periodice românești vechi | `/carte-bibliofila`, 77 titles, each linked to its catalogue record |
| Periodice dâmbovițene | `/periodice-dambovitene`, 144 PDFs grouped by title |
| Miscellanea, Maximafilie, Ex-libris, Manuscrise | official pages; described on `/biblioteca-digitala` |
| Cartofilie (two entries) | `/biblioteca-digitala#cartofilie` |
| Carte românească sec. XVII–XVIII, Memorie locală, two Periodice românești sec. XX | `/biblioteca-digitala#fara-documente`, with a placeholder |
| Presa scrisă; Presa online | `/presa#scrisa`; `/presa#online`, one link per year |
| Resurse pt. bibliotecari; Link-uri utile | `/resurse-bibliotecari`; `/linkuri-utile`, both under "Resurse utile" |
| Contact | `/contact` |
| Home boxes | Catalog online: the button. E-books, Noutăți, Întreabă bibliotecarul: `/servicii`. Animație culturală: `/evenimente`. Erasmus: `/erasmus`. Platforma adaptivă: `/platforma-de-invatare`. Europe Direct: `/sectii` and Resurse utile |
| Old footer | same links in the footer |

Added from the user regulation and the 2026 tariffs, which are scanned PDFs: `/permis`, `/program`, `/servicii#tarife`.

## Choices between official sources

- Hours: the home page of the official site, which carries the December notices. The usual hours of the children's branch come from Secții și filiale.
- Collection size: 376.706 at 31 December 2025, from the 2025 activity report.
- Page limits for copying: 10, from the 2026 tariffs.
- Loans: article 6 (students without residence: one title) and article 30 a (outside the county: one title) of the user regulation.
- "Vacanță la bibliotecă": the 2026 edition ran from 29 June to 31 July.

- "Cu permisul de utilizator" on `/servicii`: the official page lists these services as given with the card; only the ones the user regulation (article 11 A) calls free are described as free.
- Photos of the rooms carry no captions on the official site. Use one for a section only when it can be recognised; Depozit legal and Carte Tehnico-Științifică have none.

## Open placeholders

- Hours on public holidays without their own notice; hours of the reading room, multimedia and special collections after 3 January 2027, to be confirmed.
- Where and when library cards are issued at the main building.
- New books and subscriptions for 2026.
- Salary list for September 2024.
- Documents of the four collections listed at `/biblioteca-digitala#fara-documente`.
- Press list for 2025 and 2026.
- Captions and years of the three old photos on `/istoric`.
- Institutional contacts of the libraries in the county.
- Who can join the learning platform, and how.
- PDF files for "Curier" 1998 no. 2, 2005 no. 1 and 2, 2009 no. 1, 2014 no. 2, and for "Graiul Dâmboviței" 1938 no. 3–4.
- Map of the main building, step-free access, parking.

## What to edit for what

- Hours, phones, section texts: `content/sections/*.json`. They feed the home page, `/program`, `/sectii` and `/contact`. `hours.week` starts on Monday; `hours.periods` are announced changes and disappear by themselves once they are over.
- Events: `content/events/*.json`; `id` is the number of the official announcement. The home page shows the three newest.
- Navigation and footer columns: `content/globals/header.json`.
- Blocks: `src/bjdb/blocks.tsx`. New ones worth copying: `issues` (many years or issue numbers), `books` (catalogue cards), `names` (columns of names).

## Style

Burgundy `#8a1a2c` from the sign, the roof and the printed crest; Alegreya Sans; square corners. The motif is the battlement of the tower in the crest, only on the top edge of the footer. The crest is cropped from the printed programme of the 2026 Salonul Editorial, where it is larger than in the website header.

## For the next site

- `crawl.mjs` counts external links but does not open them. Request every linked PDF once (`curl -I`, one per second) before publishing.
- An entry of `issues` without `href` is drawn as a dashed placeholder.
- `serve.mjs` on a port already in use fails quietly in the background, and the checks then run on somebody else's site. Compare the page title first.
- `SiteMenu` tells groups from links by the presence of the `children` key, so a mapped item must not carry `children: undefined`. `Header/Component.tsx` drops it.
- A panel made only of groups looks better as a grid with one column per group than with CSS columns.
- Links that every page of the source repeats (a tutorial PDF here) turn up in every list taken from a page. Filter them.

## Images

Linked from www.bjdb.ro: `gfx/slider/`, `gfx/scurt_istoric_*`, `gfx/7.2.jpg`, `gfx/9.2.jpg`, event posters. Changed copies in `public/`: `logo.webp`, `og.jpg`. Photos with recognisable people were left out.

## Fixed after the independent check, 22 December 2026

- Home card: two titles only with residence in the county, one for the others (user regulation of 31 January 2024, articles 6 and 30 a).
