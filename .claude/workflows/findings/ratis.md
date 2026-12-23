# ratis

Source: http://ratis.ro/ (read on 23 December 2026) and the firm's four-page catalogue in English, dated 2017
(http://www.ratis.ro/wp-content/uploads/catalog-ratisserv.pdf). Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagină | the logo, `/` |
| Despre | `/despre` |
| Produse | Produse (dropdown), "Toate produsele" `/produse` |
| Matrițe | `/produse#matrite` |
| Piese de schimb | `/produse#piese-de-schimb` |
| Sisteme de reciclare | `/produse#sisteme-de-reciclare` |
| Serie mică și înaltă precizie | `/produse#serie-mica` |
| Scule la temă | `/produse#scule-la-tema` |
| Reascuțiri | `/produse#reascutiri` |
| Tehnologie | Tehnologie (dropdown), "Tehnologie, pe scurt" `/tehnologie` |
| Capabilități tehnologice | `/tehnologie#capabilitati` |
| Dotare | `/tehnologie#dotare` |
| Proiectare CAD/CAM | `/tehnologie#proiectare` |
| Certificări | `/certificari` |
| Cariere | `/contact#cariere` |
| Contact (with form) | `/contact`; the form is linked, not copied |
| Catalog | `/catalog`; the PDF is linked |

Added to the Produse group: "Scule așchietoare" (`/produse#scule`), the distribution described on the Despre page.

## Content choices

- Machines and working dimensions come from page 3 of the catalogue, the fuller list. Page 2 gives other values for two
  of them: Doosan Lynx 220 with 220 mm diameter (page 3: 200), DMC 635V with 635 x 510 x 460 mm and a 4th axis
  (page 3: 635 x 460 x 410, 3 axes). The smaller values are used. Page 2 also leaves out NVX5100, DMU 75 and DMU 95.
- Machine names follow the makers' spelling: Mori Seiki, Vesta (the table on page 3 has "Mari Seiki", "Westa").
- Staff numbers differ (15 on Despre, 27 in the catalogue) and are left out. So are the turnover of 2010, the share of
  goods from world leaders (90%, no date) and the claim of being the regional leader.
- Postal code 611069, as on the website.
- Diplomas are those readable in the firm's own photo; two of them show no full year or rank, so none is added.
- Products without a published description say what to send for an offer, not what the firm does.
- The six categories stand under "Produse și servicii la cerere": the firm does not say which of them it makes itself.

## Placeholders

- Description of each of the six categories, with lead times and examples.
- Certificates: standard, number, issuer, validity.
- Open positions.

## Pictures

All are changed copies (converted, resized or cropped); the source address is in each `content/media/*.json`.
The example parts are cut out of page 3 of the catalogue. The picture of the tools is a plain crop of the firm's brochure,
left of the milling cutter that carries another maker's name. Do not paint over parts of a photo: it shows.

## For the next site

- Example parts on a coloured catalogue page can be cut out by script: flood from the edge through every pixel close to
  the background colour, keep the largest shapes, enlarge three times and use the mask as transparency.
- `src/components/Fit.tsx`: a visitor types the size of a part and sees which machines take it, drawn to one scale.
  Data in `content/globals/machines.json`.
- A photo with a sloped edge: on wide screens the slope can cut through heads. Look at 1920 px too.
