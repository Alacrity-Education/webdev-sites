# mariarosetti (Maria Rosetti Tower, București)

Built on 23 December 2026 from https://mariarosetti.ro/ (Romanian and English).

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

## Open placeholders

- Floors free now, rent, service charge, lease terms.
- Public transport nearby, entrance to the car park.
- Visiting hours, legal name of the company, tax ID, trade register number.

## Choices

- The source has no dates. Every list of areas stands beside a request to phone for what is free.
- The areas of "Etajele 1–5" and "Etajele 6–9" stand as published. The source does not say "per floor"; the plans show one floor. No totals are given.
- Level names: "Subsol" and "Demisol", as on the tab with the areas and in English. The first view of the same page says "Subsol 1" and "Subsol 2".
- Facilities: the Romanian and the English list each have items the other lacks (own generator; class A, independent heating). Both languages show all of them. The groups are ours.
- The fax number stands only on the English contact page of the source.
- Names of staff are left out; the general telephone and e-mail are enough.
- Fourteen of the 31 gallery photos are left out: eleven show tenants' name plates, three show people or cars from close by.
- The map link opens the point OpenStreetMap has for Strada Maria Rosetti nr. 6. It lies on the outline named "Rosetti Tower" there, about 65 m east of the marker on the original map.

## For the next site

- Home tiles can carry the whole menu: the tile a visitor chooses returns as the head of its page (`RenderPage.tsx`).
- `src/components/Tower.tsx`: the building as a stack of slabs, one per storey, as wide as its area. Choosing a level shows its plan. `#etajele-1-5` in the address opens a level.
- `public/harta-strazi.svg` and `StreetMap.tsx`: street map from one request to the main OpenStreetMap API; Overpass answered 406. Street names are SVG text in the site's typeface, and on phones the map is cropped, not shrunk.
- Two languages with one page route: `src/site/route.tsx`; numbers stand once, in `content/globals/levels.json`.
- Level names with an en dash (“Etajele 6–9”) break after the dash in a narrow table: `white-space: nowrap`. Check the labels on the slabs at 320, 360 and 375 px in both languages.
