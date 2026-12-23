# cibatex

Source: https://cibatex.ro/, read on 23 December 2026: three pages, Romanian only. No robots.txt (404) and no terms page.
The site frame (layout, menu, small components) follows imaxim; the text, drawings and colours are its own.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| despre noi (the home page) | `/#despre-noi` |
| servicii | `/servicii` |
| contact | `/contact` |

## Open placeholders

- Opening hours and e-mail address (`/contact`). The home page and `/contact` ask visitors to phone first.
- Photos of finished work and of the workshop (`/servicii`). The official site shows none, so the pictures here are drawings.
- Current R.A.R. authorisation and ISO certificate. The source names Aut. nr. 2919/2005 and ISO 9001/2001; the page gives them in the past tense and asks visitors to phone for the documents in force.

## Choices

- The turnover on the official home page has no year, so it is left out.
- The slogan is the text of the banner on the official site.
- The area on `/contact` (Bulevardul Cetății, Str. Gheorghe Lazăr) comes from the map picture on the official contact page. The picture itself is not copied. The map link searches for the street and number.
- "Când ne sunați" is advice for the caller, not a statement about the firm.
- The logo is redrawn as SVG from the published one, without its gradient and outline.
- Motif: blue areas end in five passes of a spray gun (`Edge` in `src/components/Bits.tsx`).

## For the next site

- An inline SVG without a size takes the height of its `viewBox` ratio inside a flex row. Position it absolutely when it only decorates an edge.
- A firm with three short pages needs three pages here too. Drawings of the services fill the place of missing photos without claiming anything.
- Public Overpass servers did not answer on that day; plan the map early, or do without it.
- A focus outline in the text colour disappears on a dark footer. Give the footer its own `:focus-visible` colour, and tab through the whole page once.
- A large phone number that does not wrap can pass the screen edge just above the breakpoint where its columns start. Measure `scrollWidth` at that exact width.
