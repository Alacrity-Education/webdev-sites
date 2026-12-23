# compactgrup

Redesign proposal for COMPACT GRUP SRL, Brăila: windows and doors from laminated timber, factory at Lacu Sărat.
Source: https://compactgrup.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

The original bar is flat, with five items; the gallery is linked from the front page and the footer.

| Original | Here |
| --- | --- |
| Home | `/` |
| Uși | `/usi`, with the sections `#exterior` and `#interior` |
| Ferestre | `/ferestre` |
| Galerie foto (footer, front page) | `/galerie`, now in the menu, sorted by what the photos show |
| Download | `/download`: the logo, the only file published there |
| Contact | `/contact`, with `#oferta` |
| Front page: Despre noi, Certificare, project notes | `/despre-noi`; the two documents of 2015 are linked |

## To be supplied by the firm

- opening hours of the showroom and the factory
- street number of the showroom, street of the factory
- prices, colour chart, product catalogue
- certificate in force with its dates: the site names ISO 9001:2000 and SRAC certificate 6297, without dates
- confirmation of the warranty (5, 5 and 3 years, undated page) and of the technical data
- whether it measures, delivers and fits, where and how fast: nothing is published, so nothing is claimed
- place and year of the works in the gallery
- outcome of the project with code RUE 1207

## Choices

- Sections such as "68*81" have no unit on the original; they are written in millimetres here, and the front page and both product pages say so.
- The heat-transfer value is quoted exactly as published.
- The firm's comparison with other materials is left out; "ecological" is attributed to the firm.
- The postcode and registration numbers come from the firm's document of November 2015. The person named there is left out.
- Three gallery photos are left out: a wardrobe, one with a person in view, one partly blurred.
- The number of glued layers in the drawing is not published; the note under it says that it is only indicative.
- All photos are linked. They are 480 px wide, so none is shown wider than about 400 px. The logo is traced into `src/components/Logo.tsx`.

## For the next site

- Two photos of one door, closed and open, from the same spot: `src/components/Door.tsx` cuts the closed one into its leaves with `clip-path` and turns them on their hinges over the open one. Only the two linked photos are needed. Look for such pairs in galleries.
- Cross-sections drawn in SVGs with the same `viewBox` in equal columns are automatically at one scale (`src/blocks/Profiles.tsx`).
- `src/blocks/Facts.tsx` takes a photo beside the rows, which is tighter than a text-and-photo block followed by a table.
- `site-menu.css` puts a 3 px line under each menu item, which lifts the labels 2 px above a phone number or button beside them. A transparent `border-top` of the same width puts them back on one line.
