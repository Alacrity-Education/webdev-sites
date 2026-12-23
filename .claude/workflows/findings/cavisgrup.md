# cavisgrup

Source: https://cavisgrup.ro/ (Romanian only, one page with seven sections and a contact form). No `robots.txt`, no terms page. Read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Produse si servicii | `/produse-si-servicii`, with a section for each of the three groups |
| Galerie Foto | `/galerie-foto` |
| Portofoliu | `/galerie-foto`, whose title is "Galerie foto și portofoliu" |
| Cariera | `/despre-noi#cariera` |
| Contact | `/contact`; the form is a link to the company's own |

The original has no groups, so the menu is flat.

## Choices

- Logo redrawn as SVG from the published one, mark and lettering side by side. The crescent beside the first photo comes from its ring.
- Photos: resized copies with lighter haze. The two of the bus shelters are also cropped, and a poster in them is blurred.
- Captions name only the work and the place that the company names.
- The structure of the code comes from `site/tflavanda`; colours, first screen and order of the home page are different.

## Questions for the company

- What are the address and the opening hours (`/contact`)?
- What are the full legal name and the registration details (`/contact`)?
- Who should visitors ask for, and may the first name stay on the contact page?
- In which years were the three works made, and are there photos of halls, gates, stairs, railings and wrought iron (`/galerie-foto`)?
- Are there open positions now (`/despre-noi#cariera`)?

## For the next site

- A two-colour logo: trace each colour alone with `potrace` and let the lower colour reach a little under the upper one, or a white line shows between them.
- A crescent without SVG: a coloured box with an elliptic left side, and the photo inside it moved right with the same `border-radius`.
