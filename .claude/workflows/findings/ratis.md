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

- Machines and working dimensions come from page 3 of the catalogue.
- Machine names follow the makers' spelling: Mori Seiki, Vesta.
- Not used: staff numbers, turnover, the share of goods from world leaders and the claim of being the regional leader.
- Postal code 611069, as on the website.
- Diplomas are listed as they read in the firm's own photo.
- Products without a description say what to send for an offer.
- The six categories stand under "Produse și servicii la cerere".

## Questions for the firm

- How should each of the six categories be described, with lead times and examples, and which of them does the firm make itself?
- Which certificates does the firm hold: standard, number, issuer, validity?
- Are there open positions?
- What are the working dimensions of the Doosan Lynx 220 and DMC 635V?
- How many employees does the firm have?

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
