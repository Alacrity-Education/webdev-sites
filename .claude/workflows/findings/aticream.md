# aticream: S.C. ATI-CREAM S.A., ice cream factory (Târnovița, Brădești, Harghita)

Source: http://aticream.ro/, read on 23 December 2026. No `robots.txt` (404), no terms page, no notice of a move.
The footer has a plain copyright line. Romanian and English exist in full.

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
| Two pictures marked "nou!" on the home page: Bricco apricot-yoghurt, whisky 4750 ml | one line with both links under the premium flavours on the home page, said to be undated |
| Poll on the favourite ice cream | left out (a form) |

Six product entries of the Romanian menu lead to pages without content: Snowy, Mini Lady, Rewita, Tini, Jessica,
Premiamo Comore Mini. They are left out. 25 products remain.

## Decisions

- Name: "S.C. ATI-CREAM S.A.", as on every page of the source. The brief says S.R.L.; to be confirmed by the company.
- Nothing on the source is dated; the newest figure is from 2007. Every page says so and asks readers to phone first.
- Quality systems (ISO 9001:2000, HACCP, IFS) and the places in the county top are given as the company's own statement.
- Vafă and Rolatti: the source names S.C. MEOTIS S.R.L. as producer and ATI-CREAM as distributor. Shown on both products.
- ARO cornet: the Romanian page says 60 mg, the English one 60 gr. We show 60 g.
- Fruit Cup: its published ingredients repeat Banana Split, while the photo shows other fruit. Marked on the page.
- The sundaes have no names on the page; the names come from the company's own file names.
- ARO and TIP stand among the company's products on the source. We say nothing about who owns the names.
- English texts are the company's, with spelling corrected (biscuits, lime, pistachio, blood orange).
- Colours from the logo: red `#d5121a`, blues `#124896` and `#0c3876`. Font: Commissioner. The wave comes from the company's header picture.

## Open placeholders

- Prices, minimum order, delivery area, terms for freezers and displays.
- Ingredients, allergens, shelf life.
- Certificates with number and validity, years of the county top.
- Working hours, tax number, trade register number.

## For the next site

- All product pictures had the same swirl behind the product. The median of the "blue" pixels over 25 pictures gives the
  empty background; the difference from it cuts out every product (numpy and scipy are enough). A flat panel in exactly the
  background's colour hides what is left at the edges.
- Pictures of 550 x 250 px look sharp if a panel shows them at about 500 px and the file is enlarged twice beforehand.
- Packs cut by the edge of the source picture must touch the edge of the new panel, or they seem to float.
- `site-menu.css` sets the `--sm-*` colours on `.sm`; change them in that file, because a second `.sm` rule in `globals.css`
  can lose by loading order.
- Wordmark on a photo: enlarge 16 times, blur by 6 px, threshold against the local background, then `potrace -O 5`. Simple shapes are quicker to redraw as curves.
- Pictures on the source's home page can carry content that the menu does not show, such as products marked as new. List the
  pictures of every page, not only the text, before calling the menu table complete.
