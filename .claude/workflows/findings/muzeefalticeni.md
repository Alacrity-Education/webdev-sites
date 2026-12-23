# muzeefalticeni: findings

Site: https://muzeefalticeni.webdev.alacrity.ro, branch `site/muzeefalticeni`. Checked on 22 December 2026.
One site for four museums, in Romanian only, like the originals.

## Sources

- Used: `ionirimescu.wordpress.com`, `mihailsadoveanu.wordpress.com`, `galeriaoamenilordeseama.wordpress.com`. Their robots.txt allows every page used.
- **Not used: `muzeulapelor.wordpress.com`.** Its robots.txt disallows all robots. Nothing on this site comes from it, and it is not linked. The facts about Muzeul Apelor come from the other three official sites (address and Facebook page on the Irimescu contact page; founding and naming on the Galeria's page about Mihai Băcescu).

## Original menus and where each item went

| Site | Item | Here |
| --- | --- | --- |
| Irimescu | Muzeul | Muzee > Muzeul de Artă „Ion Irimescu” |
| | Artistul | Artistul > Viața lui Ion Irimescu |
| | Știri | Evenimente > Știri |
| | Evenimente | Evenimente > Evenimente |
| | Opera | Artistul > Opera |
| | Video | Foto și video > Video (YouTube links, not embedded) |
| | Foto | Foto și video > Foto |
| | Tarife | button „Program și tarife” |
| | Contact > Informații publice | Contact > Contact, Informații publice (documents stay on the official site) |
| Casa Sadoveanu | Muzeul, Prezentare | Muzee > Casa Memorială |
| | Biografie | Personalități > Biografia lui Mihail Sadoveanu |
| | Galerie media > Fotografie, Video | Foto și video > Foto; Foto și video > Video, link to the original |
| | Contact, Tarife | Contact; Program și tarife |
| | Info | Evenimente > Știri |
| Galeria | Muzeul | Muzee > Galeria |
| | Personalități > Index A to Z | Personalități > Oamenii de seamă; each letter links to its page on the official site |
| | Cetățeni de onoare | Personalități > Cetățeni de onoare |
| | Evenimente, Știri | Evenimente |
| | Galerie foto / video | Foto; link to the original |
| | Fălticeni | Muzee > Orașul Fălticeni |
| | Contact, Tarife | Contact; Program și tarife |

Not carried over: a school contest page (it is not in the original menu).

## Sources used

- Irimescu: hours Tue to Fri 8 to 16, Sat and Sun 9 to 17, and phone 0230 541 370, from the site header.
- Galeria: hours Tue to Sun 8 to 16, from the header. Prices are labelled 2025, as on the page.
- Casa Sadoveanu: hours Tue to Sun 8 to 16, from the site header and the contact page.
- A placeholder next to the hours asks for confirmation.

## Questions for the museums

- Muzeul Apelor: what are the hours, prices, phone and exhibits, and can it send photos?
- Casa Sadoveanu: is there a landline (the site links to the official contact page), what is the exhibition after the 2023 reopening, and can it send photos of the furnished rooms?
- Irimescu, Casa Sadoveanu and Galeria: what are the hours? Galeria: photos of the rooms and the year of the house?
- In which year was the upper storey of the Irimescu museum built?
- What are the year, material and size of each sculpture, the free entry rules outside Irimescu, the hours on public holidays, the access for disabled visitors and the guided tours?
- What is the 2027 programme? Can the museums send the activity reports after 2020 and their public documents?

Honorary citizens who are pupils or students are not listed; the page links to the full list.

## For the next site

- For hours, read the whole page, footers and sidebars included.
- WordPress.com resizes linked photos: add `?w=800` to the address. `src/site/Photo.tsx` builds a `srcset` from it, so even a 3.5 MB original needs no copy in git.
- A WordPress sitemap lists the photos of every post (`image:loc`). The best pictures here (the main hall, the building after repairs, the artist's rooms) are in posts, not on the menu pages.
- `lastmod` in the sitemap gives a date for each page.
- `Tiles` with `kind: "works"` shows cut-out sculptures with `mix-blend-mode: multiply`, so white photo backgrounds disappear on the tinted tile.
- `site-menu.css` can load after the site's CSS. Set the `--sm-*` colours on `.site-header .sm`, not on `.sm`.
- Six groups and a button fit at 1024 px only with a tighter header (last block of `globals.css`).
- Before starting a preview server, check that the port is free: with a taken port, the crawl silently tested another site.

## Fixes after the independent check, 22 December 2026

- The note about upcoming events carries the date of the last check. The date is not computed in the browser on purpose: it says when a person last checked.
- `prices.note` in `content/locations/` is the note beside the Galeria prices, shown on `/program-si-tarife` and on the museum's page.
- The footer names the three official sites that may be read and points to `/contact` for Muzeul Apelor.
