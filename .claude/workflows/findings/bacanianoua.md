# bacanianoua (BĂCĂNIA NOUĂ SRL, Iași)

Source: http://www.bacanianoua.ro/.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Bacania | `/` (Băcănia) |
| Despre bacanie | `/despre-bacanie` |
| Produse | `/produse`, a dropdown with the ten categories of the original side list, in the same order |
| Carne: Afumaturi (Porc, Vita, Pasare), Specialitati, Carnati si tocatura, Salamuri | `/produse/carne`, one section each |
| Branzeturi si lactate, Peste, Masline, Condimente, Delicatese, Sucuri, Bere | rows on `/produse` with their subcategories |
| Patiserie si inghetata | `/produse/patiserie-si-inghetata` |
| Vin: Vrac, Sticla, Crama Oprisor | `/produse/vin` |
| Evenimente, Noutati | named in the placeholder on `/contact` |
| Contact | `/contact`, without the form; address and phone |
| Home: "Produse speciale" | `/`, the same six products |
| Footer: Termeni si conditii, Sitemap | no page; the footer lists all pages and categories |
| Footer: Facebook | footer and `/contact` |

## Decisions

- The photos are smaller webp copies in two or three widths. The `source` field of each record holds the original address.
- Products carry the years 2013–2015 (the photos' dates) and a request to phone first.
- Varieties of mustard, tea, ice cream, beer and bottled Budureasca wine are read from the labels in the shop's product photos.
- Products without a photo are named in a line under the grid.
- The text on `/despre-bacanie` is the shop's own.
- Logo traced with `potrace` from the published PNG. The moustache is used once more, on the home page and as icon. Orange from the shop's own pages.
- First screen: a tall photo at the left edge of the screen with the text beside it; on phones the photo stands above the title.
- Share picture: `public/images/bacania-noua-share.jpg`, made of the photo and `public/sigla.svg`. Look at the file after every change.

## Questions for the shop

- What are the opening hours?
- Which of the products and categories should be shown, and at what prices?
- Which cheese, fish, olives, juices, jams and coffee should be shown?
- Which ice cream flavours and wine vintages should be shown?
- What are the ingredients and allergens of the products?
- Which e-mail address, CUI and trade register number should appear?
- Are there events or news to announce?

## For the next site

- `SiteMenu`: a group heading can be a link (`href` on the group), so a category page is reachable from the menu itself.
- Logo, phone button and menu button in one row: measure 353 to 400 px too, not only 320. A logo width of `clamp(min, 100vw - rest, max)` keeps the row inside the margins.
- `SiteMenu` with a long group: a grid with six rows and `grid-auto-flow: column` keeps the original order in three columns, if headed groups span as many rows as they have lines.
- `<use href="/file.svg#id">` with `fill="currentColor"` gives one logo file for a light header and a dark footer.
