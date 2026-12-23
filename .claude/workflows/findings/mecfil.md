# mecfil

Source: https://mecfil.ro/ (Romanian only, nine pages). `robots.txt` closes only `/wp-admin/`. Contact data: the contact
page, last changed in November 2019. Technical data: the service pages and the machine list, October and November 2012.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Servicii (group without a page) | dropdown "Servicii" |
| Servicii: Prelucrari mecanice | `/prelucrari-mecanice` |
| Servicii: Acoperiri galvanice | `/acoperiri-galvanice` |
| Servicii: Confectii sudate | `/confectii-sudate` |
| Certificari | `/certificari` |
| Controlul calitatii | `/controlul-calitatii` |
| Galerie Foto | `/galerie-foto` |
| Contact | `/contact` |
| Footer menu: Dotari | `/dotari`, last in the "Servicii" dropdown |

The button "Cere ofertă" leads to `/contact#oferta`: the company takes requests by phone and e-mail.

## Open placeholders

- Opening hours (`/contact`).
- The current certification (`/certificari`).

## Questions for the company

- Which machines are in the workshop now, how many, and at which largest sizes? How many gear hobbing machines FD 500?
- Are the size of the zinc baths and the 80 kg barrel still right?
- Which certificate is in force, for which activities and until when?
- When is the workshop open for visits and deliveries?
- How many people work there now?
- Which materials do you machine, to what tolerances, and what is the largest welded part?
- How should customers send drawings, and to which address?
- Which newer photos of parts and of the workshop may be shown?

## Choices to confirm with the company

- Technical data carry the year 2012 and a request to phone first.
- The gallery is grouped by workshop and shows parts and workshop pictures; captions only describe what is visible.
- "Vig" is written WIG.
- Logo redrawn as SVG from the published one, with the tagline as published.
- One photo is a cropped copy (`public/images/piese-flansa-sudate.webp`); the others are linked.

## For the next site

- `src/blocks/Sizes.tsx` draws the largest sizes of machines at one scale, from numbers in the page file: a `calc()` width
  and an `aspect-ratio` per drawing, `vector-effect: non-scaling-stroke` for the lines, dimensions as normal text.
- `src/blocks/Machines.tsx` is a machine table that stacks on phones, with the unit added there by CSS.
- A thin logo in even strokes is redrawn faster by hand as SVG strokes than traced from a 193 px picture.
