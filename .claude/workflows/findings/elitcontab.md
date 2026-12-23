# elitcontab

Accounting and grant consulting firm in Constanța. Official site: https://elitcontab.ro/, read on 23 December 2026.
Five pages, plain CSS and typed JSON. The code base (JSON reader, `Section`, `Md`, `tel()`) comes from `site/medelite`.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order.

| Original | Here |
| --- | --- |
| INDEX | Acasă `/` |
| DESPRE NOI | `/despre-noi` |
| SERVICII | `/servicii` |
| SOLUTII | `/solutii` |
| CONTACT | `/contact` (header button) |
| Consultanta, Analiza, Elaborare proiect (from SOLUTII, one page) | `/solutii#consultanta`, `#analiza`, `#elaborare` |
| SISTEMELE ISO and one page for each certificate (from DESPRE NOI) | `/despre-noi#certificate` |
| Contabilitate in Constanta (footer) | `/servicii`, which has the same list |

## Choices

- The accounting details (evidență financiară și de gestiune, evidență de personal, INTRASTAT, documentație pentru credite) come from the description of the official site, not from its visible text. The page says so.
- E-mail: the contact page gives office@elitcontab.com, the side column of every page office@elitcontab.ro. The second is used. Ask the firm which one is right.
- The sentence about funding programmes "running now" is left out, because it has no date.
- Certificates are the firm's own published emblems, linked, with a note that they carry no date.
- The address opens a map search, not a confirmed point.
- The home page names the source of each list, because its services and questions come from inner pages of the official site.
- No photographs are published, so the first screen is our own drawing of an account book. The double line under a final total is the one motif.

## Open placeholders

- Opening hours, floor or office number, postal code
- E-mail address to be confirmed
- Prices
- Team and professional membership of the accountants
- Issue date and validity of the certificates
- Funding programmes the firm works with now
- Photographs of the office or team

## For the next site

- Nominatim, Photon and Overpass refuse automated requests. Without coordinates on the official site, link to a map search with the full address.
- `menu-test.mjs` and `crawl.mjs` do not report a page a few pixels wider than the screen. Compare `scrollWidth` with the window at 320 px: a brand with `flex: none` beside the menu button was too wide.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
