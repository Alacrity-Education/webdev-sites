# muzeugalatiadj

Muzeul Istoriei, Culturii și Spiritualității Creștine de la Dunărea de Jos (muzeul eparhial din Galați).
Sources: the museum's own website and brochure, and the news pages of its owner, Arhiepiscopia Dunării de Jos (`https://edj.ro`). Checked on 22 December 2026. The museum's pages were read in the Internet Archive's copies, mostly from January to July 2026 (contact page: 10 February 2026; older exhibition pages: earlier copies); the news pages directly.

## Original menu and where each item went

The original menu is flat: eight items, no groups. Labels got their diacritics; the order is kept.

| Original | Here |
| --- | --- |
| Despre | Despre > Istoricul palatului `/despre`; the chapel has its own page, `/despre/capela` |
| Expoziții | Expoziții > Expoziții temporare `/expozitii`, Expoziția permanentă `/expozitii/permanenta`, Arhiva 2015–2019 `/expozitii/arhiva` |
| Evenimente | `/evenimente`; the events of 2015–2019 are in the archive |
| Cataloage | `/cataloage` |
| Parteneri | Despre > Parteneri `/parteneri` |
| Programe educaționale | `/programe-educationale` |
| Ateliere restaurare | `/ateliere-de-restaurare` |
| Contact (hours, tickets, guided visits, hall hire, shop) | `/contact`, with a section for each; the button "Program și bilete" leads to `/contact#program` |
| Front page: Galerie | Despre > Galerie foto `/galerie` |
| Front page: Tur virtual, and the tour of the Queen Maria exhibition | Expoziții, marked as links to the official site |
| Termeni și condiții (cookies) | Left out: this site sets no cookies |

Eight items plus a button do not fit one row at 1024 px, so Parteneri moved into Despre.

## Where to change what

- Hours, prices, address, phone: `content/globals/museum.json`. The two short price lines on the front page are in `Visit` in `src/muzeu/Blocks.tsx`.
- Menu and footer: `content/globals/header.json`.
- A new exhibition or event: one file in `content/events/`. `type` is `expozitie` or `eveniment`; `start` and `end` are ISO dates; `when` replaces the printed dates if the museum gives them less exactly. "În desfășurare" and "Expoziții anterioare" are worked out in the browser.
- Pages: `content/pages/`; `a--b.json` is `/a/b`.
- Legal holidays: `openStatus` in `src/muzeu/dates.ts` never promises that the museum is open; it asks visitors to call. Add real holiday hours under `hours.special.periods`.

## Placeholders, to be supplied by the museum

- Holiday hours.
- Confirmation of the ticket prices for 2026 and 2027.
- Closing day of „Apostolat la Dunărea de Jos” (the poster says "ianuarie 2027"; the page counts it as open until 31 January).
- Events in 2027; video recordings and press material.
- PDF, cover and year of six catalogues, and the PDF of the museum's brochure ("vezi broșura" on the original Despre page), which is not linked yet.
- Current web addresses of three partners shown without a link: the Tecuci museum, Direcția pentru Cultură Galați and the Galați school inspectorate.
- Courses running now, their ages and dates, and confirmation of the prices (the ones shown come from the contact page).
- Services held in the chapel during the year.
- Whether the restoration workshops take outside work, and the contact person.
- Step-free access, parking, contact persons.
- Dates and origin of the objects shown.
- Larger photos of the rooms and of the objects (the published ones are 114 to 961 px wide).

## Where official pages differ

- Hours: four announcements from 2024–2026 say Tuesday to Saturday, 08:00–16:00. The contact page and the brochure say 9:00–17:00. The site uses the announcements.
- Start of the construction: 1898 in the museum's history and brochure, 1895 in two articles. The site uses 1898.
- Size of the permanent exhibition: about 1,200 objects in the brochure, "over 1,000" in a 2025 article. The site says "peste 1.000".

## For the next site

- WordPress photos exist in several sizes (`name-300x200.jpg`, `-768x512`, `-1024x682`). Listed as `variants` in the media record they give a real `srcset` without copying files. Portrait and square photos have other widths, so take the addresses from the article's HTML.
- One catch-all route can serve both pages and dated entries. Two routes would clash when `/expozitii/permanenta` is a page and `/expozitii/<name>` an entry.
- A small logo drawing made of rectangles and arches is quicker to redraw as shapes than to trace, and the same file then serves as logo, favicon and picture for cards without a photo.
- Measure the header beyond 1440 px too: the page has a maximum width, so a menu that fits at 1440 px can stick out of the bar at 1920 px when a wider window also gets wider spacing.
- `crawl.mjs` counts links to other websites but does not open them. Open the partner links by hand.
- Alegreya Sans prints old-style figures by default; `font-variant-numeric: lining-nums` makes prices and hours easier to read.
