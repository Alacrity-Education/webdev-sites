# fiade

Redesign proposal for FIADE S.R.L., Timișoara: construction equipment hire with operators.
Source: https://fiade.ro/, read on 22 December 2026. Romanian only. No robots.txt.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| HOME (text "Despre noi") | `/`, with the company text under `#despre` and the client list under `#clienti` |
| PORTOFOLIU (the whole list) | `/portofoliu`, first link of the dropdown |
| Side list of ten machine types | the dropdown "Portofoliu", the row of drawings on the home page and the side list on `/portofoliu`, one section each |
| CONTACT | `/contact` |
| LOCALIZARE | `/contact#localizare` |
| GALERIE FOTO | `/galerie-foto`, with the 27 photos of the hire list |
| GDPR | footer link to the official page |

## To be supplied by the firm

- opening hours; hire prices and terms (transport, deposit, minimum period)
- current number of machines and employees, with a date
- buckets of the M316D; working width of the BW 80-AD2; capacity of the 962H
- models of the Hamm, Bomag and CAT rollers
- larger photos
- the logo as a file

## Contact and makes

- The list of makes follows the hire list.
- 0762 236 644 is shown last.
- One e-mail address is shown: office@fiade.ro.

## Choices

- All figures come from `content/globals/fleet.json`, read by the home page, the list and the photo page.
- `public/utilaje/*.svg` are our own drawings, all to one scale and standing on their lower edge.
- `excavator-camion-604.webp` is the left part of the official banner, without its lettering.
- The wordmark was redrawn from the same banner. It is made for dark backgrounds.
- The map is drawn from OpenStreetMap data and marks the street.

## For the next site

- When only small photos are available, a row of simple drawings makes a sharper first screen than an enlarged photo, and it can double as the menu of machine types.
- `subgrid` keeps drawings on one ground line while the labels under them wrap differently.
- For a small map, `https://api.openstreetmap.org/api/0.6/map.json?bbox=…` gives everything in one request.
- Rows of labels in narrow cells: look at the first width of each breakpoint. At 1280 px the longest label was cut by its neighbour, and no tool reported it.
- A map cropped to a square on phones needs its own `object-position`, or the street name ends at the edge.
- `shot.mjs` pictures wider than the window (378 instead of 375 px) reveal sideways overflow that the other tools do not report.

## Questions for the company

- From which years are the rental contracts with the listed companies?
- How many machines and employees does the company have today?
- Which makes should the list of machines name?
- Which telephone numbers and e-mail addresses should the contact page show?
