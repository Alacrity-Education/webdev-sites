# fiade

Redesign proposal for FIADE S.R.L., Timișoara: construction equipment hire with operators.
Source: https://fiade.ro/, read on 22 December 2026. Romanian only. No robots.txt, terms page or copyright notice.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| HOME (text "Despre noi") | `/`, with the company text under `#despre` and the client list under `#clienti` |
| PORTOFOLIU (the whole list) | `/portofoliu`, first link of the dropdown |
| Side list of ten machine types | the dropdown "Portofoliu", the row of drawings on the home page and the side list on `/portofoliu`, one section each |
| CONTACT | `/contact` |
| LOCALIZARE | `/contact#localizare` |
| GALERIE FOTO | `/galerie-foto`. The original page holds no photos; ours shows the 27 photos of the hire list |
| GDPR | footer link to the official page |

## To be supplied by the firm

- opening hours; hire prices and terms (transport, deposit, minimum period)
- current number of machines and employees, with a date
- unit of the "80, 120" buckets of the M316D; working width of the BW 80-AD2 (published as "0,80 cm"); meaning of "20 tone" at the 962H
- models of the rollers listed only as Hamm, Bomag and CAT
- larger photos: the published ones are at most 300 px wide
- the logo as a file

## Where the official pages differ

- The company text (undated) says 47 machines, the hire list adds up to 71. The home page gives both, and says so.
- The text names JCB and Case; no entry of the list has these makes. Our list of makes follows the hire list.
- 0762 236 644 is in the official footer but not on the official contact page. It is shown last.
- The contact page lists a second e-mail address; only office@fiade.ro is shown.

## Choices

- All figures come from `content/globals/fleet.json`, read by the home page, the list and the photo page.
- `public/utilaje/*.svg` are our own drawings, all to one scale and standing on their lower edge.
- `excavator-camion-604.webp` is the left part of the official banner. The company name lettered over the sky was painted out.
- The wordmark was redrawn from the same banner. It is made for dark backgrounds.
- The map is drawn from OpenStreetMap data and marks the street, because the house number is not in that data.

## For the next site

- When only small photos are available, a row of simple drawings makes a sharper first screen than an enlarged photo, and it can double as the menu of machine types.
- `subgrid` keeps drawings on one ground line while the labels under them wrap differently.
- For a small map, `https://api.openstreetmap.org/api/0.6/map.json?bbox=…` gives everything in one request.
- Rows of labels in narrow cells: look at the first width of each breakpoint. At 1280 px the longest label was cut by its neighbour, and no tool reported it.
- A map cropped to a square on phones needs its own `object-position`, or the street name ends at the edge.
- `shot.mjs` pictures wider than the window (378 instead of 375 px) reveal sideways overflow that the other tools do not report.

## Source notes taken off the pages

The pages now speak only to visitors. The earlier wording, with the source and date of each fact:

- 71 de utilaje, în zece categorii, închiriate cu personal de deservire. Datele sunt cele din lista publicată pe [fiade.ro](https://fiade.ro/prodlist.php), citită la 22 decembrie 2026. Lista nu are dată: sunați la [0722 446 986](tel:+40722446986) ca să aflați ce este disponibil.
- Crește numărul de clienți și, odată cu el, numărul de utilaje și de deservenți. Prezentarea firmei, publicată fără dată, vorbește despre 50 de angajați și 47 de utilaje de construcții.
- Excavator pe pneuri Komatsu, la încărcat. Fotografie de pe fiade.ro.
- Lista publicată pe site-ul oficial, citită la 22 decembrie 2026, însumează 71 de utilaje. Numărul diferă de cel din prezentare; sunați pentru situația la zi.
- Pe harta OpenStreetMap, strada Nicolae Filimon apare în cartierul Freidorf. Este marcată strada întreagă, nu clădirea de la nr. 6.
- Site-ul oficial nu publică programul, prețurile, costul transportului, garanția sau perioada minimă de închiriere. Până le comunică firma, întrebați la telefon.
- Societăți naționale și internaționale, așa cum apar în prezentarea firmei de pe site-ul oficial. Lista nu are dată.
- inclus; lista menționează „20 tone”, fără alte precizări

## Questions for the company

- From which years are the rental contracts with the listed companies?
