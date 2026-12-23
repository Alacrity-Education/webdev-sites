# aticream: S.C. ATI-CREAM S.A., ice cream factory (Târnovița, Brădești, Harghita)

Source: http://aticream.ro/, read on 23 December 2026. `robots.txt` answers 404.
The footer has a copyright line. Romanian and English exist in full.

## Original menu and where each item went

| Original (RO / EN) | Here |
| --- | --- |
| Prima pagina / Home | `/`, `/en` |
| Despre noi / About us | `/despre-noi`, `/en/about-us` |
| Produse / Products, with six groups | dropdown; `/produse`, `/en/products` with a table of all products |
| Băț, Cornet, Caserola, Vafă, Sandwich, Premium | `/produse/<form>`, `/en/products/<form>`; each product is a section with its own `#address` |
| Horeca | `/horeca`, `/en/horeca` |
| Persoana de contact / Contact person | section on `/contact`, own menu item as before |
| Contact | `/contact`, `/en/contact` |
| Picture buttons for the six forms above the logo | the row of six products on the home and products pages |
| Two pictures marked "nou!" on the home page: Bricco apricot-yoghurt, whisky 4750 ml | one line with both links under the premium flavours on the home page |
| Poll on the favourite ice cream | left out (a form) |

The site shows 25 products. Snowy, Mini Lady, Rewita, Tini, Jessica and Premiamo Comore Mini wait for content from the company.

## Decisions

- Name: "S.C. ATI-CREAM S.A.", as on the source.
- Figures shown: 1993, July 1994 and the production of 2007, each with its year. Every page asks readers to phone before an order.
- Quality systems (HACCP, IFS) and the places in the county top are given as the company's own statement, with a request for the certificates in force.
- Vafă and Rolatti: the source names S.C. MEOTIS S.R.L. as producer and ATI-CREAM as distributor. Shown on both products.
- ARO cornet: 60 g.
- Fruit Cup: "Întrebați la telefon ce ingrediente și alergeni are". Allergens and ingredients are never guessed.
- The names of the sundaes are those of the company's picture files.
- Contact numbers are shown by role (sales, director), without names.
- English texts are the company's, in current spelling (biscuits, lime, pistachio, blood orange).
- Colours from the logo: red `#d5121a`, blues `#124896` and `#0c3876`. Font: Commissioner. The wave comes from the company's header picture.

## Open placeholders

- Prices, minimum order, delivery area, terms for freezers and displays.
- Ingredients, allergens, shelf life.
- Certificates with number and validity, years of the county top.
- Working hours, tax number, trade register number.

## Questions for the company

- Is the legal form S.A. or S.R.L.?
- Who should be named for sales and management, and with which number?
- Which ingredients does Fruit Cup have, and which allergens do the products contain?
- Which certificates are in force: number, validity?
- Are Snowy, Mini Lady, Rewita, Tini, Jessica and Premiamo Comore Mini in production?
- Which capacity and number of employees should the page give?

## For the next site

- All product pictures had the same swirl behind the product. The median of the "blue" pixels over 25 pictures gives the
  empty background; the difference from it cuts out every product (numpy and scipy are enough). A flat panel in exactly the
  background's colour hides what is left at the edges.
- Pictures of 550 x 250 px look sharp if a panel shows them at about 500 px and the file is enlarged twice beforehand.
- Packs cut by the edge of the source picture must touch the edge of the new panel, or they seem to float.
- `site-menu.css` sets the `--sm-*` colours on `.sm`; change them in that file, because a second `.sm` rule in `globals.css`
  can lose by loading order.
- Wordmark on a photo: enlarge 16 times, blur by 6 px, threshold against the local background, then `potrace -O 5`. Simple shapes are quicker to redraw as curves.
- Read the pictures of every page, not only the text, before calling the menu table complete: products marked as new can stand in a picture.
