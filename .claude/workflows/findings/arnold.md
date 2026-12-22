# arnold

Redesign prototype for ARNOLD SRL, construction company with a Caparol showroom, Sfântu Gheorghe. Source: https://arnoldsrl.ro/ (Romanian, read on 22 December 2026). The site carries "Copyright © 2012" and no other date, so everything that changes with time is shown with that note.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Logo (home, slideshow) | `/`: services, five galleries, showroom, contact. One slideshow photo that is in no gallery (the coloured tower block) opens the gallery of exteriors |
| Despre | `/despre`. The list of reference works moved to `/referinte#lista` |
| Referinte (five galleries on one page) | `/referinte` and one page for each gallery |
| Contact | `/contact`: phone and e-mail |
| Caparol (button at the end of the bar) | dropdown "Caparol", kept last |
| Showroom, and the six product categories | in the dropdown, `/caparol/...`; the row of categories stays on top of each product page |
| "Tipuri de structuri" (three pages of render samples) | one section at the end of `/caparol/tencuieli` |

Left out: the article about the Beijing stadium and the supplier's letter on the Caparol page (material of the manufacturer).

## Open placeholders

- Address and opening hours of the showroom and the depot; office hours. The site gives one address (contact page and certificates) and does not say what is there, so it is labelled "Adresă", not "Sediu".
- Current certificates (the published ones were valid until 16 September 2014), current number of employees, length of the warranty on works, who awarded the prizes.
- Year, place and kind of each reference work; captions for the photos.
- Current Caparol range and prices.

## Notes

- `exterior/22.jpg` is the same file as `exterior/16.jpg`, so the gallery shows it once. The showroom page here has four photos.
- "10 years" is the producer's warranty on materials, not the company's own.
- The Craiova roof (over 1 million mp) was done "through ARCON ELINTECH". Both words stay.
- Health claims about paints are left out or attributed to the product description.
- The source text on renders mixes "silicatic" and "siliconic" between two products. Only what is clear is kept.
- Two product names are written as on the packaging: ElectroShield, Natur- & Kunststeinsiegel.
- Photos have no captions in the source. The alt texts describe what is visible and name no building.
- Photos are 600 px wide: beside the text or in a grid, never across the page. All are linked. Product pictures are 120 px and shown at that size.
- The logo is a roll of waterproofing membrane, redrawn from the banner. The same roll sits on the edge of the footer; large photos take the logo's one rounded corner.
- Code started from the `buildeco` branch. New blocks: `Services`, `Works`, `Links`, `Products`, `Samples`; `Jump` marks the current page.
- To spare the source site, photos already downloaded for viewing can be copied into the test tools' cache (`/tmp/webdev-photos-<uid>/<host>/<sha1 of the address>`, plus a `.json` with status and headers).
