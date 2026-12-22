# culturahusi: Casa de Cultură „Alexandru Giugaru” Huși

Sources, read 2026-12-22: https://www.culturahusi.ro/ (`robots.txt` allows everything but `/wp-admin/`)
and https://www.cinema-dacia-husi.ro/ (no `robots.txt`), the cinema run by the same institution.
Live: https://culturahusi.webdev.alacrity.ro

## Menu

Same order, same addresses, diacritics added.

| Original | Here |
| --- | --- |
| Acasa | the logo |
| Despre noi, with one item below it: Despre Al. Giugaru | dropdown with both pages |
| Evenimente, Galerie Foto, Ansamblul Folcloric, Clubul de Sah, Trupa de Balet, Cinema Dacia | pages at the same addresses |
| Contact | `/contact`, the highlighted button |
| Politica de Confidentialitate (footer) | footer link to the official page |
| Home: Program, Locatie, Informații | the parchment band with both addresses; the exhibitions phone is on `/despre-noi` |
| Cinema Dacia: job notices of 2024 | link to the official page |
| Newsletter form, partners | left out: forms do not work here, and no partner names were found |

## How the site is built

- `src/blocks/RenderBlocks.tsx` maps `blockType` to `src/blocks/casa/`. An unknown type fails the build.
- `src/components/casa/`: types and readers, small parts, dates, the event list (upcoming and past, split in the browser).
- `src/app/globals.css` is plain CSS; Tailwind is off in `postcss.config.js`.
- `src/components/SiteMenu/site-menu.css` switches to the phone list below 1200 px instead of 1024: seven items and a button need the room.

| Change | File |
| --- | --- |
| Address, hours, phone of either place | `content/globals/footer.json` (used on every page) |
| Add an event | `content/events/<id>-<slug>.json`; it gets its own page and moves to the past by itself |
| "Checked on" date | the box in `src/components/casa/EventList.tsx` |
| Ticket prices, and the date they were read | `content/pages/9-cinematograf-dacia.json` |
| Menu and footer columns | `content/globals/header.json` |

Style: parchment and the engraved head come from the logo (traced from the 225 px file into
`public/sigla.svg`); Archivo is the official site's text font; Bitter resembles the logo's lettering
and only sets the name. The motif, `public/caramida.svg`, is the brick panel with a white lozenge under the
windows of the house, copied brick by brick. It stands where there is no usable picture.

## Images

Linked from the official site, in the reduced sizes it already offers (`srcset`, see `variants` in
`content/media/`). Copies kept because they were changed:

| File | Change |
| --- | --- |
| `1-fatada` | cropped to the upper facade, without the people in front |
| `2-hora` | just over 1 MB, resized |
| `public/og.jpg` | the actor's portrait, cropped for link previews |

No picture for the ballet group and Children's Day: the photos and the poster show children. For the
same reason most chess and ensemble photos are only linked as a page. The press cuttings are quoted
as facts, not shown.

`public/harta.svg` is drawn from OpenStreetMap data, labels in `Visit.tsx`. OpenStreetMap has the
building of the Casa de Cultură, but not number 15 on strada General Teleman, so that street is coloured instead.

## Where the official pages disagree

| Subject | Sources | Here |
| --- | --- | --- |
| Phone | 0335413106 (header, footer, contact) and 0235481035 (side panel) | the first |
| Free cinema tickets for people with disabilities | 5 a month (price list), 2 per film (rules) | the price list |
| Cinema hours | closing at 17:00 Tuesday to Thursday, but films start later | the published hours, beside a link to the programme |
| "Remember", first edition | the poster has no year | 2024, from the weekdays and the upload date |
| Tour of July 2004 | 16–19 July or 17–20 July in Switzerland | only "July 2004" |
| Giugaru's Caragiale titles of 1942, 1953, 1958 | called plays; the directors and years are those of the films | title, year and director, without calling them either |

## Open placeholders

- History of the house, founding year, leadership and team.
- Whether "zilnic" includes weekends and legal holidays.
- Social media addresses.
- Upcoming events.
- Folk ensemble: rehearsals, enrolment, current leadership.
- Chess club: days, ages, fee, coach, contests.
- Ballet group: ages, days, fee, teacher, shows, a photo without recognisable children.
- A photo of Cinema Dacia.
- Names of partners and sponsors.

## For the next site

- Browsers break "10:00–17:00" after the dash on phones. `nb()` in `ui.tsx` keeps hours, "nr. 2" and hyphenated words together.
- Almost every fact was in a poster, a photo or a newspaper scan.
- WordPress keeps reduced copies next to the originals (`-1024x683`, `-724x1024`). The height is rounded either way: try it before linking.
- Check each linked file by number: two ensemble photos were mixed up here until a screenshot showed it.
- For screenshots, answer the official site's photo requests from local copies, so that testing does not load it.
