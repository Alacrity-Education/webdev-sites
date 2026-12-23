# consild (CONSILD SRL, structural design, Bucharest)

Official site: https://consild.ro/, read on 23 December 2026. Romanian. Black from the logo, concrete grey,
one yellow; Jost, close to the capitals of the logo. First screen: the firm's photograph of the stadium, with a
white panel that goes down in steps, like the beams under the stands.

## Original menu and where each item went

Flat, so this one is flat too. Same labels and order.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi`; its list "Lucrari de referinta" is on `/proiecte#lucrari`, grouped by kind of building |
| Proiecte, seven project pages | `/proiecte` and `/proiecte/<same address as the original>` |
| Contact, with a form | `/contact`; the form is a link to the official page |

## Questions for the firm

- Opening hours and registration data? (placeholder on `/contact`)
- Works after 2015? (placeholder on `/proiecte`)
- Who coordinates design now, and who are the technical experts and verifiers?
- Years for Lukoil CFB Cazan, the hall in Mizil and the works listed without a year?
- When were the Balotești baths and the Foișor hospital completed? Shown as "din 2011" and "din 2012".
- Is the reading right that the firm's part at the Lia Manoliu stadium was the reinforced concrete, without the
  suspended roof? Both the project page and the list are written that way here.
- Should the direct numbers of the two coordinating engineers be shown on `/contact`? Only the office line is shown now.
- Romfelt Plaza: is the underground parking 10.000 m² in all? Shown that way.
- Which name should be used for the baths? The title of the project page is used: "Băi termale Balotești".

## Choices

- "Stadionul Național (BNR)" and the Lia Manoliu stadium are separate works in the firm's list and stay separate.
- Grouping of the works is ours; names, places and years are the firm's.
- Names of the design programs without versions.
- The two drawings (`src/blocks/Drawings.tsx`) use only published numbers: 15 + 25 bays of 18 m, and the storeys
  of the nine Romfelt blocks. Each says that it is a scheme.
- The map link opens the street, not the number, and its label says so.

## For the next site

- `src/components/Gallery.tsx`: linked photographs in a grid, enlarged in a `<dialog>`, with arrow keys and Escape.
- `src/blocks/Projects.tsx`: cards, a list in large type and a grouped list of works, from `content/projects/` and
  `content/globals/works.json`.
- `.cards-wide` in `globals.css`: seven cards fill three rows, the first and the last over two columns. Container
  units (`cqw`) keep their photographs as high as the others.
- `public/logo.svg`: skyline and name traced from the published PNG and placed side by side for a low header.
- The photographs exist as `-1024x576`, `-1024x768`, `-768x1024` and `-1024x615` copies; the originals are 1 to 3 MB.
