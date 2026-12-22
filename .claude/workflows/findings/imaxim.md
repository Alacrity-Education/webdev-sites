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

## Open placeholders

- The phone number for towing. The contact page says towing is non-stop, without a number.
- What each "Rev." column of the ITP table covers. The abbreviations are kept as published.
- The date of the opening hours and of the ITP tariffs. Both are shown with a request to phone first.
- The exact point on a map. The address is a street corner without a number, and the map link is a search for it.
- Photos of the premises and the workshop.
- The current quality certification. The official site has a certificate (SR EN ISO 9001:2008, C 1965) valid from 24 January 2014 to 23 January 2017 and an ISO 9001:2000 seal; neither is shown, because both are out of date.

## Choices

- General hours and ITP hours differ, so each has its own heading.
- The certificate of 2014 has another form of the address. The contact page's address is used.
- Vehicle sales, parts and LPG are named only on that certificate, so they are not listed as services.
- The first screen is a drawing. Its red pointers have the shape of the red "i" in the logo and refer to the body measuring system, which measures 6 points at once.
- Two small pictures from the site are kept as WebP copies, not enlarged: the headlight (its empty left edge cropped off) and the blue panel. No caption says that they show the firm's work.

## For the next site

- A small logo set in a common typeface can be redrawn: fit each letter's outline (fontTools) to the box measured on the enlarged logo. This is cleaner than tracing when the picture is noisy.
- Archivo sets "ITP în" almost without a gap, because of the kerning after P. A little `word-spacing` fixes it.
- In a table that stacks on phones, cells with `display: flex` separate the figure from its unit. Give the label `margin-right: auto` instead of `space-between`.
- An `openGraph.title` in the root layout is shown for every page. Leave title and description out of `openGraph`, and Next uses each page's own.
