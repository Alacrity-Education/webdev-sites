# cibatex

Source: https://cibatex.ro/, read on 23 December 2026: three pages, Romanian only.
The site frame (layout, menu, small components) follows imaxim; the text, drawings and colours are its own.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| despre noi (the home page) | `/#despre-noi` |
| servicii | `/servicii` |
| contact | `/contact` |

## Questions for the firm

- Opening hours and e-mail address (`/contact`)? The home page and `/contact` ask visitors to phone first.
- Photos of finished work and of the workshop (`/servicii`)? The pictures here are drawings.
- Which R.A.R. authorisation and ISO certificate are in force? The page asks visitors to phone for the documents.

## Choices

- The turnover figure is left out.
- The slogan is the text of the banner on the official site.
- The area on `/contact` (Bulevardul Cetății, Str. Gheorghe Lazăr) comes from the map picture on the official contact page. The picture itself is not copied. The map link searches for the street and number.
- "Când ne sunați" is advice for the caller, not a statement about the firm.
- The logo is redrawn as SVG from the published one, without its gradient and outline.
- Motif: blue areas end in five passes of a spray gun (`Edge` in `src/components/Bits.tsx`).

## For the next site

- An inline SVG without a size takes the height of its `viewBox` ratio inside a flex row. Position it absolutely when it only decorates an edge.
- A firm with three short pages needs three pages here too. Drawings of the services stand where photos would, without claiming anything.
- Public Overpass servers did not answer on that day; plan the map early, or do without it.
- A focus outline in the text colour disappears on a dark footer. Give the footer its own `:focus-visible` colour, and tab through the whole page once.
- A large phone number that does not wrap can pass the screen edge just above the breakpoint where its columns start. Measure `scrollWidth` at that exact width.
