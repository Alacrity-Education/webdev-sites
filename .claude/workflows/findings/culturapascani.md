# culturapascani: Casa Municipală de Cultură „Mihail Sadoveanu” Pașcani

Source: https://culturapascani.ro/ (read 2026-12-22). `robots.txt` allows the pages used. Romanian only.
Live: https://culturapascani.webdev.alacrity.ro

## Menu

The original menu is flat: Acasă, Evenimente, Teatru, InfoCenter, G.D.P.R., Contact, and a search icon. "Teatru" and "Evenimente" lead to pages that group others, so here they are dropdowns.

| Original | Here |
| --- | --- |
| Acasă | the logo; its "Povestea noastră" section became the page `/povestea-noastra` |
| Evenimente | dropdown: `/evenimente`, `/festivaluri-si-traditii`, tickets, archive |
| Evenimente > Arhivă (2021–2025) | `/evenimente#arhiva`, links to the official year pages |
| Teatru (covers theatre, dance and brass band) | dropdown "Teatru" (page title "Teatru și ansambluri"): `/teatru` and the three group pages, with their original addresses |
| InfoCenter | dropdown; `/infocenter` lists the documents by subject, each linking to the official page |
| G.D.P.R. | `/infocenter#gdpr`, linking to the official text |
| Contact | `/contact`, the one highlighted button |
| Search | left out: the site has 38 pages and no server |
| Contact form | e-mail links with a ready subject |
| Footer: Biblioteca Municipală | left out |

## How the site is built

- `src/blocks/RenderBlocks.tsx` maps `blockType` to `src/blocks/site/` (`Heroes`, `Agenda`, `Text`, `Visit`). An unknown type fails the build.
- `src/components/site/`: `content.ts` (types, readers), `ui.tsx` (`Section`, `Photo`, `A`, `Rich`, `Missing`, `Button`), `EventList.tsx` (next, upcoming and past, split in the browser in Romanian time).
- One root layout in `src/app/layout.tsx`. `src/app/globals.css` is plain CSS; Tailwind is off in `postcss.config.js`.
- An event is one file in `content/events/`: `start`, `end`, `time`, `place`, `price`, `image`, `summary`, `body`, `missing`, `source`. It moves to the past by itself the day after `end`.
- The "checked on" date is in the `Nothing` box in `EventList.tsx`.

Style: the two oranges of the logo, Figtree. The motif is the logo's three-arched building, redrawn in `public/sigla.svg`; as an arcade (`public/arcada.svg`) it stands on the footer. Events without a poster show the logo mark.

## Images

Linked from the official site, with the smaller sizes WordPress already serves there as `srcset` (`variants` in `content/media/`). Ask its `/wp-json/wp/v2/media?_fields=source_url,media_details` once for all sizes.

Copies in `public/images/`, only where changed:

| File | Change |
| --- | --- |
| `50-rapsozii-costume` | cropped to the costumes, no faces |
| `51-trubadurii-sousafon` | cropped to one adult musician |
| `52`, `53`, `56`, `57`, `59` posters | cropped above the mobile numbers |
| `54-afis-1-decembrie` | cropped above the group photos |
| `55-afis-cenusareasa` | cropped above the list of young actors |
| `58-afis-dragobete` | cropped, and over 1 MB before |

## Questions for the house

- Is the address nr. 2B or nr. 2? 2B is used.
- Which ages do the dance groups take? The 2026 ones (6–9, 10–12, 13–15) are used.
- Were Rapsozii founded in 2016? 2016 is used.
- Was the earlier group active 2002–2006? It is used.
- Is the singer's name of 3 March spelled Ouatu? The poster is used.
- „Domnul cu camelii”, 2025: 5 May or 10 April? Only the year is shown.
- Icons exhibition: 6 April – 4 May, from the poster. Is that right?
- Rampa Teatrală: „național” or „internațional”? internațional is used.
- Zilele Mihail Sadoveanu: which edition is it? No edition count is given.
- Opening hours, ticket office hours, ways to pay?
- Joining the theatre troupe and the brass band; rehearsal timetable; free places in the dance groups?
- Hall equipment, rental terms and fees, accessibility?
- Staff list and organisation chart; budget, annual report, internal regulation, Law 544/2001 form?
- Latest repertoire and prizes of Prometeu and of Rapsozii?
- End of the „Configurații” exhibition; company and price for „Mizerabilii”; dates of the 2027 festivals?
- A photo of the whole brass band without recognisable children?

## For the next site

- Hall names, the 309 seats and most of the timeline are in a scanned 47-page management project linked from InfoCenter. Look through such PDFs before calling a fact missing.
- Archived event posts hold facts beside a group's own page: Prometeu's shows of 2021–2025 and a 2021 prize of Rapsozii came from there. Search all pages of `/wp-json/wp/v2/posts`.
- Sign-up hours (Monday to Friday, 9–12) are on a workshop poster.
- A cropped poster keeps the title and date and loses phone numbers and pupils' names.
- In zsh `"$B:src/..."` is read as a modifier and stops the script; run such loops with `bash`.
