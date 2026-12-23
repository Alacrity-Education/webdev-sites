# generalservexim (www.generalservexim.ro)

Romanian only, 21 pages. Sources: the firm's own pages.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Raticide | dropdown, "Toate raticidele" (`/raticide`) first |
| Masterrat bloc, momeala, pasta, peleti | one page each, same order |
| Insecticide | dropdown, "Toate insecticidele" (`/insecticide`) first |
| Taifun plus, Sanitox, Quick Bait | one page each, same order |
| Non-toxice | dropdown, "Toate produsele non-toxice" (`/non-toxice`) first |
| Non-toxice / Raticide | heading in the dropdown and section `/non-toxice#raticide`: Statii intoxicare, KO Trap, Capcana lipici, Capcana de lemn, one page each |
| Non-toxice / Insecticide | heading in the dropdown and section `/non-toxice#insecticide`: X-trap Prison, X-trap, one page each |
| Contact | `/contact` |
| Home, "Servicii deratizare-dezinsectie" | `/servicii`, added to the menu before Contact |
| Home, "Detalii" at the services, to www.dezinsectie-deratizare.ro | not linked; see the questions below |
| Home, "Stiati ca" | `/stiati-ca`, linked from the home page and the footer |

## Questions for the firm

- Which products and packs do you sell now, and at what prices?
- What are the authorisation numbers, labels and safety data sheets of the products?
- Where do you offer pest control services, at what rates and hours?
- Does www.dezinsectie-deratizare.ro present your own services, and should the services page link to it?
- Is KO Trap meant for rodents only, or for insects too?
- What are the opening hours and the street address in Crevedia?
- Which company data (CUI, trade register number) should the contact page show?
- Which first-aid and disposal instructions stand on the labels?
- Can you send photos of the team and of the works at Crevedia?

## Choices

- Technical data carry the year 2015 in their heading, and every product page asks visitors to phone first.
- Safety: every rodenticide and insecticide carries one sentence, "Citiți eticheta de pe ambalaj. La înghițire sau contact, sunați la 112." (`src/blocks/Label.tsx`). First aid and disposal are a marked gap. Storage and use lines are the firm's own words.
- First screen: the rat with its "Testament" from the Masterrat packaging, standing on the red band of the logo.
- `src/blocks/Finder.tsx` lists the products pest by pest, from the uses named on each product page.
- Copies in `public/images/`: the rat (cropped, stickers removed), the Masterrat wordmark (cropped), the bait blocks and Sanitox (lighter files). All other photos are linked, large ones in WordPress's `-1024x` size.
- The logo is redrawn: hexagon and lettering traced from larger pictures of the packaging.
- Not used: comparisons with other producers, the anniversary badge, the third e-mail address, which bears a person's name.

## For the next site

- Packaging artwork is often published much larger than the logo file. It gave a hexagon 250 px wide for tracing, and the first picture.
- A blur of 0x9 before the threshold removes the steps of an 8x enlargement; `potrace -a 1.25 -O 3` then gives clean curves.
- Archivo has a width axis (`axes: ['wdth']`) for wide, heavy headings, with ș and ț, in one font file.
- A band that runs from the screen's left edge to the logo: `::before` on the brand link, `right: 100%`, `width: 50vw`. It needs no `overflow` rule, because content to the left never scrolls.
