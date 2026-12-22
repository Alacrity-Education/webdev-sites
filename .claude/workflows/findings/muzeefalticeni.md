# muzeefalticeni: findings

Site: https://muzeefalticeni.webdev.alacrity.ro, branch `site/muzeefalticeni`. Checked on 22 December 2026.
One site for four museums, in Romanian only, like the originals.

## Sources

- Used: `ionirimescu.wordpress.com`, `mihailsadoveanu.wordpress.com`, `galeriaoamenilordeseama.wordpress.com`. Their robots.txt allows every page used.
- **Not used: `muzeulapelor.wordpress.com`.** Its robots.txt disallows all robots. Nothing on this site comes from it, and it is not linked. The facts about Muzeul Apelor come from the other three official sites (address and Facebook page on the Irimescu contact page; founding and naming on the Galeria's page about Mihai Băcescu).
- No notice of a move to a new website on the three sites used.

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

Not carried over: a 2016 school contest page (it is not in the original menu).

## Choices where official pages differ

| Subject | Shown here | Also published |
| --- | --- | --- |
| Hours, Irimescu | Tue to Fri 8 to 16, Sat and Sun 9 to 17 (site header) | Mon to Fri 8 to 16 (contact page) |
| Phone, Irimescu | 0230 541 370 (header) | 0230 238 040 (contact page) |
| Hours, Galeria | Tue to Sun 8 to 16 (header) | Tue to Sun 9 to 17 (contact page) |
| Hours, Casa Sadoveanu | Tue to Sun 8 to 16 (site header and contact page) | Tue to Sun 9 to 17 (foot of the front page) |
| Prices, Galeria | labelled 2025, as on the page | the menu says 2026 |
| Galeria house, year built | placeholder | 1850, or before 1880 |
| Upper storey, Irimescu museum | around 1890 (building history) | 1909 (interview) |

The header text has no date, so nobody can tell which version is newer. The other version is written in a placeholder next to the hours.

## Open placeholders

- Muzeul Apelor: hours, prices, phone, exhibits, photos.
- Casa Sadoveanu: a landline (only a mobile number is published, so the site links to the official contact page), the exhibition after the 2023 reopening, photos of the furnished rooms.
- Irimescu, Casa Sadoveanu and Galeria: confirmed hours. Galeria: photos of the rooms, year of the house.
- Year, material and size of each sculpture. Free entry rules outside Irimescu. Hours on public holidays, access for disabled visitors, guided tours.
- 2027 programme. Activity reports after 2020 and public documents of the other three museums.
- Honorary citizens: six pupils and students are left out on purpose; the page says so and links to the full list.

## For the next site

- Page footers and sidebars on WordPress sites can carry another set of hours. Read the whole page, not only the header and the contact page.
- WordPress.com resizes linked photos: add `?w=800` to the address. `src/site/Photo.tsx` builds a `srcset` from it, so even a 3.5 MB original needs no copy in git.
- A WordPress sitemap lists the photos of every post (`image:loc`). The best pictures here (the main hall, the building after repairs, the artist's rooms) were in old posts, not on the menu pages.
- `lastmod` in the sitemap dates pages that carry no date.
- `Tiles` with `kind: "works"` shows cut-out sculptures with `mix-blend-mode: multiply`, so white photo backgrounds disappear on the tinted tile.
- `site-menu.css` can load after the site's CSS. Set the `--sm-*` colours on `.site-header .sm`, not on `.sm`.
- Six groups and a button fit at 1024 px only with a tighter header (last block of `globals.css`).
- Before starting a preview server, check that the port is free: with a taken port, the crawl silently tested another site.

## Fixes after the independent check, 22 December 2026

- "La 22 decembrie 2026, muzeele nu aveau anunțat…" is now "Niciun eveniment viitor anunțat la ultima verificare…, 22 decembrie 2026". The date is not computed in the browser on purpose: it says when a person last checked.
- `prices.note` in `content/locations/` explains why Galeria has 2025 prices (page title 2025, menu 2026). Shown on `/program-si-tarife` and on the museum's page.
- The upper storey of the Irimescu museum: both years (around 1890 and 1909) are on the same official front page. The step now says so.
- The footer named one of four official sites. It names the three that may be read and points to `/contact` for Muzeul Apelor.
