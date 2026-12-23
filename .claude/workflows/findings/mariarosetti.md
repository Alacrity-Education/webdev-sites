# mariarosetti (Maria Rosetti Tower, București)

Source: https://mariarosetti.ro/. Romanian and English.

## Original menu and where each item went

A flat menu of four items, shown as tiles on the home page, so it stays flat here and the tiles stay on the first screen.

| Original item | Here (Romanian, English) |
| --- | --- |
| Logo | `/`, `/en` |
| Galerie foto | `/galerie-foto`, `/en/photo-gallery` |
| Prezentare imobil, with the tabs Clădire and Dotări | `/prezentare-imobil`, `/en/building-presentation`; each tab is a section, linked by a button under the title |
| Locație | `/locatie`, `/en/location` |
| Contact | `/contact`, `/en/contact`, the highlighted button |
| RO / EN flags | "EN" / "RO" in the bar; it opens the same page in the other language |

## Questions for the firm

- Which floors are free now? Rent, service charge, lease terms?
- Are the areas of "Etajele 1–5" and "Etajele 6–9" given per floor?
- Public transport nearby, entrance to the car park?
- Visiting hours, legal name of the company, tax ID, trade register number?

## Choices

- Every list of areas stands beside a request to phone for what is free. No totals are given.
- Level names: "Subsol" and "Demisol", in both languages.
- Facilities: both languages show the same full list. The groups are ours.
- Contact shows the general number, the marketing department, the fax and the general e-mail. No names of staff.
- Gallery: photos without tenants' name plates, and without people or cars from close by.
- The map link opens the point OpenStreetMap has for Strada Maria Rosetti nr. 6, on the outline named "Rosetti Tower" there.

## For the next site

- Home tiles can carry the whole menu: the tile a visitor chooses returns as the head of its page (`RenderPage.tsx`).
- `src/components/Tower.tsx`: the building as a stack of slabs, one per storey, as wide as its area. Choosing a level shows its plan. `#etajele-1-5` in the address opens a level.
- `public/harta-strazi.svg` and `StreetMap.tsx`: street map from one request to the main OpenStreetMap API. Street names are SVG text in the site's typeface, and on phones the map is cropped, not shrunk.
- Two languages with one page route: `src/site/route.tsx`; numbers stand once, in `content/globals/levels.json`.
- Level names with an en dash (“Etajele 6–9”) break after the dash in a narrow table: `white-space: nowrap`. Check the labels on the slabs at 320, 360 and 375 px in both languages.
