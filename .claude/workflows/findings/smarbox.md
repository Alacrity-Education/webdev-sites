# smarbox

Source: https://smarbox.ro/ (read on 23 December 2026). Very small site in Romanian, 5 pages, none dated.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Smarbox (home) | Smarbox `/` |
| Ambalaje Carton | Ambalaje carton `/ambalaje-carton`: the nine boxes, the construction drawings, the advantages |
| Contact | Contact `/contact` |
| "Cere o ofertă de preț!" button | The button in the menu, to `/contact#oferta` |
| Livrare (linked from a badge on the home page) | Livrare `/livrare`, now also in the menu |
| Cutii de transport (linked from the home page and the footer) | Section `/ambalaje-carton#cutii-de-transport`, also in the footer |
| Facebook | Footer |

The original menu has no groups, so there are no dropdowns.
The request form is replaced by phone and an e-mail that already has the form's questions written in it.

## Content choices

- The nine photo captions are the original ones. One picture has two names (Cutii Autoformare on the home page,
  Cutii Arhiva Mare on Ambalaje Carton): we use the home page. Two of our captions add what the picture shows ("și mâner", "și capac").
- The three groups on `/ambalaje-carton` (transport, autoformare, arhivare) are ours, made from the captions.
- The courier's name and the 5500 localities stand on an undated page. They appear only on `/livrare`, with that note.
- J40/10552/2002 is a registration number. The site does not say when the company started, so neither do we.
- The bank account is not repeated, only linked.
- Two generic pictures on the transport page, the courier's picture and the map picture are not used.

## Placeholders

- Opening hours.
- Registered office (only the work point is published).
- Delivery time, current courier, collection from the work point.
- Prices and standard sizes: the site has none, and the page says so.
- Larger product photos: the originals are about 300 x 180 px each.

## For the next site

- Product photos with a paper texture in the background: enlarge 4 times, blur slightly, keep what is darker than 80% of the
  background, take the largest area, soften the edge. Dividing the picture by the background colour also removes its tint.
  Nine cutouts took one short script, and they stand on any colour.
- Several small cutouts in a row on a flat colour make a first picture when no large photo exists.
- A logo with even, square lettering is quicker to draw as SVG strokes than to clean after `potrace` (190 px original).
- Small technical drawings: read the corner coordinates from an enlarged copy and redraw them as polygons.
