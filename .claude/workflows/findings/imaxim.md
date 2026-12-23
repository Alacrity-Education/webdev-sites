# imaxim

Source: http://www.imaxim.ro/, read on 22 December 2026. Romanian only. Model: automobileviena.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (link in the banner, same text as Despre noi) | `/` (logo, and "Prima pagină" in the footer) |
| Despre noi | `/despre-noi` |
| Servicii: Diagnosticare electronica, Intretinere, Mecanica, Tinichigerie si Vopsitorie, Electrica, Masuratori | Servicii > `/servicii#diagnosticare`, `#intretinere`, `#mecanica`, `#tinichigerie`, `#electrica`, `#masuratori` |
| Detalii ITP | `/itp` |
| Contact | `/contact` |

## Questions for the firm

- Which phone number should be called for towing?
- What does each "Rev." column of the ITP table cover? The abbreviations are kept as published.
- Which opening hours and ITP tariffs apply? Both are shown with a request to phone first.
- What is the exact point on the map? The map link is a search for the address.
- Can the firm send photos of the premises and the workshop?
- Which quality certification is in force?
- Does the firm sell vehicles, parts or LPG?

## Choices

- General hours and ITP hours differ, so each has its own heading.
- The contact page's address is used.
- Vehicle sales, parts and LPG are not listed as services.
- The first screen is a drawing. Its red pointers have the shape of the red "i" in the logo and refer to the body measuring system, which measures 6 points at once.
- Two small pictures from the site are kept as WebP copies, not enlarged: the headlight (its empty left edge cropped off) and the blue panel. No caption says that they show the firm's work.

## For the next site

- A small logo set in a common typeface can be redrawn: fit each letter's outline (fontTools) to the box measured on the enlarged logo. This is cleaner than tracing when the picture is noisy.
- Archivo sets "ITP în" almost without a gap, because of the kerning after P. A little `word-spacing` fixes it.
- In a table that stacks on phones, cells with `display: flex` separate the figure from its unit. Give the label `margin-right: auto` instead of `space-between`.
- An `openGraph.title` in the root layout is shown for every page. Leave title and description out of `openGraph`, and Next uses each page's own.
