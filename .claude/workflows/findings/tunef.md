# Tunef (site/tunef)

Coffins and funeral accessories for funeral firms, depot in Craiova. Official site: https://tunef.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi (home page, above the products) | Section `/#despre-noi`, in the line above the menu |
| Contact (above the products) | `/contact`, in the line above the menu |
| Sicrie | `/sicrie` |
| Lenjerii | `/lenjerii` |
| Mânere (dropdown): mânere, bară, metal, cavou | Same dropdown, four sections of `/manere` |
| Cruci (dropdown): cruci, cruci metal | Same dropdown, two sections of `/cruci` |
| Urne | `/urne` |
| Catafalc | `/catafalc`, in five sections |
| Ornamente | `/ornamente`, in three sections |
| Facebook icon | Footer link, not opened |

New here: "Cererea mea" (`/contact#cerere`), the highlighted button.

## Questions for the company

- What are the address and the opening hours of the depot in Craiova?
- What are the fiscal code and the trade register number?
- Is there a minimum order, and do you deliver?
- In which lengths is the white coffin available, and is 1 m one of them?
- What are the names of the three catafalque sets in photos 99, 110 and 111 and of the coffins in photos 11 and 12?
- Is the finish of the beech coffins "satinat"?
- Do you make some of the products yourselves today, and which ones?
- Can you send photos of the depot, of the zinc coffin and of the "Capac" ornament?

## Choices

- The first screen is a row of eight coffins from the company's own catalogue sheets, from white to black. The sheets hold two or three photos each: `perete-*.webp` and `sicriu-*.webp` in `public/images/` are crops of the upright one, scaled so that all coffins in the row have the same height. The whole sheet opens on click, linked from tunef.ro.
- All other photos are linked. Names and codes are the company's. Where several models share a name, the number of the photo is added: "Sicriu fag (foto 2)".
- "Cererea mea" keeps the chosen models and quantities in the visitor's own browser (`src/components/request.ts`). The button opens the visitor's mail program with the list written in; the message has lines for colours, sizes, firm, town and phone; nothing is sent from the site. Each line carries the address of the photo, so equal names cannot be confused; lists too long for a mail link leave the addresses out, and "Copiați lista" always has them.
- Colours: the grey-green and the cream of the logo, no other accent. The three thin lines under the header are the grooves of the cross in the logo.
- The logo is redrawn as vectors from the 233 px original: the lettering with `potrace`, the cross by hand.
- The number of models on the home page is counted from the product pages.
- Prices are asked for by phone or e-mail; the pages show none.

## For the next site

- Catalogue sheets with several photos on one flat background can be cut automatically: threshold the colour difference to the background, then take the connected areas (OpenCV).
- A header with logo, counter button and menu button needs a check at 320, 360, 375 and 390 px, each with the counter filled in.
- `object-fit: scale-down` shows small product photos at their own size and larger ones fitted, in the same grid.
- `manere` photos have two proportions; `data-wide` in `ModelGrid.tsx` keeps the wider ones whole.
