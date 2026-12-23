# lusor

Source: http://lusor.ro/, a Romanian catalogue of cleanroom equipment: a home page, six groups, about 25 pages with
product tables. The pages show their catalogue date on our site.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Îmbrăcăminte | Îmbrăcăminte (dropdown), `/imbracaminte` |
| Recomandări (îmbrăcăminte) | `/imbracaminte#clase`: the garments by cleanroom class, from the class given for each product |
| Salopete, Halate, Bonete și glugi, Mănuși, Încălțăminte, Acoperitoare încălțăminte | sections of `/imbracaminte` |
| Curățenie | Curățenie (dropdown), `/curatenie` |
| Recomandări, Lavete, Umectate, Sterile, Fără pirogene, Mopuri și accesorii, Validarea curățeniei, Carpete adezive, Aspiratoare | sections of `/curatenie` |
| Mobilier | Mobilier (dropdown), `/mobilier` |
| Bănci, Dulapuri, Cărucioare, Rafturi, Mobilier pentru laborator, Scaune | sections of `/mobilier` |
| Pentru scris | Pentru scris (dropdown), `/scris` |
| Hârtie, Pixuri, Caiete de notițe, Etichete | sections of `/scris` |
| Altele | `/scris#altele` |
| Documentare | link in the footer to the official page |
| (contact line on every page) | `/contact`, and the phone number in the header |

## Content choices

- The home page starts from the two questions of a buyer: which piece of clothing (the drawing) and which cleanroom
  class (the table). The table is built from the `classes` field of the products, so it cannot disagree with them.
- What all products of a section share stands once above them (`common`).
- Articles published by name only have one line and an e-mail link, no page of their own.
- "Lavete sterile" lists the wipes whose own table says they come sterile.
- Requests are `mailto:` links with the subject filled in, as on the original.
- The catalogue date and the request to phone first stand at the top of every product page and above the home table.
- Photos are changed copies (cropped, converted), shown at their own size. Three products are shown without a photo
  (wet wipes, detergents for mats). The triple pictures of the hoods are cut into one picture per model.
- The logo is traced from the published picture. The drawing on the first screen is our own.
- Certificates of quality and the evaluation of costs are worded as an invitation to ask.

## Open placeholders

Address, opening hours, tax and trade register numbers.

## Questions for the firm

- Which products should the catalogue show?
- What are the address and the opening hours?
- Which certificates and standards should be named for the products?
- What does the evaluation of consumable costs include?
- Which garments are recommended for each cleanroom class and industry?
- Which codes do the two clog models have?
- How many pieces are in a pack of C3 wipes of 15,2 x 15,2 cm and of 45,7 x 45,7 cm?
- Which sizes do the adhesive mats and the MW trolley come in?
- What does the "left/right" value in the glove tables mean: gloves shaped for each hand, or gloves that fit both?

## For the next site

- Where a page sets µ in the Symbol font, plain extraction gives "mm" and "mg" for µm and µg.
- A simple drawing whose label lines are links makes a sharp first screen. The labels are HTML
  placed by percentages over the SVG, so their text keeps its size on phones.
- "Size: packaging" lists read well as two columns under their label (`.pairs` in `globals.css`).
- Commissioner has a flare axis (`FLAR`) that suits logos with calligraphic letters.
