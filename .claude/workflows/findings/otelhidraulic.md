# otelhidraulic

Source: https://otelhidraulic.ro/ (Romanian only). The original is one page with `#sections`; the catalogue comes from the
firm's own public lists of products, read once and kept as JSON in `content/catalog/`.

## Original menu and where each item went

The original has a bar of six items and a column "Produse" with five groups, three of which open. Here the product groups come first in the bar.

| Original | Here |
| --- | --- |
| Acasă | `/` (the logo; "Acasă" in the footer) |
| Cum Comand? | `/cum-comand` |
| Coș Cumpărături, Autentificare | not copied; `/cum-comand` links to the firm's online shop |
| Despre Noi | `/despre-noi` |
| Contact | `/contact`, the button |
| Porți din fier forjat (24 models) | `/porti-din-fier-forjat` |
| Uși de garaj (19 models) | `/usi-de-garaj`, sectional and roller doors apart |
| Elemente din fier forjat (19 categories, 674 articles; seven that the list repeats are shown once) | `/elemente-din-fier-forjat` with search by code, and a page per category |
| Echipamente de ridicare (8 categories, 112 articles) | `/echipamente-de-ridicare`, and a page per category |
| Automatizări (9 categories, 17 models) | `/automatizari`, one section per category |

## Choices to confirm with the company

- Prices of the wrought-iron elements are shown in RON as in the catalogue, with a request to confirm by phone.
- Lifting equipment that the catalogue lists under a Hungarian or English name has a Romanian name here, with the catalogue name under it
  (also "3-way": "cu 3 brațe", "RACSNIS": "cu clichet"). "Borjuforgo" keeps its catalogue name until the company confirms what it is.
- "Prim montanți" and "Elemente inox" are the category names used; "Rosete" is written "Rozete".
- Technical data of the Roger motors is retyped into tables. Lifting equipment keeps its data sheets as pictures.
- The logo is redrawn as a flat plate from the published one. Its gold plate carries the title on the front page.
- The map link points to the centre of the map the company publishes, so its label says "zona".

## Questions for the company

- Which phone number should come first, and are the opening hours and the fax number current?
- Are the catalogue prices current, and do they include VAT?
- Delivery area, cost and time (`/cum-comand` has a placeholder)?
- Length of the guarantee?
- Prices or starting prices for gates, garage doors, lifting equipment and automation?
- Photos and details of interior stairs and metal structures?
- Romanian names for the lifting equipment: are those used here right? What is "Borjuforgo" in Romanian?
- Pictures for the articles shown without one?

## For the next site

- Catalogue pictures stay linked; the JSON keeps only path, width and height (`Shot` in `src/types.ts`), so 800 articles do not need 800 media files.
- `src/components/Items.tsx` (cards with a filter by section and data sheets in a dialog) and `CodeSearch.tsx` (search by code)
  suit any catalogue with codes.
- A bold logo plate can be traced: enlarge 14 times, sharpen, threshold the green channel, `potrace`.
