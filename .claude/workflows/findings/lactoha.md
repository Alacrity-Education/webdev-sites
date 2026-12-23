# lactoha (LACTOHA SRL, Zărnești, Brașov)

Source: https://lactoha.ro/, read on 23 December 2026. There is no robots.txt (404), no terms page, no ban on reuse
and no "we have moved" notice. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Produse (subpages Branzeturi, Lapte consum, Smantana) | dropdown "Produse": `/produse`, `/produse#branzeturi`, `#lapte-consum`, `#smantana` |
| Despre | `/despre` |
| Cereri oferte | `/cereri-oferte`; the form is linked |
| Galerie Foto | `/galerie-foto`, with the photos from the other pages |
| Contact | `/contact` |
| Home links: Aprovizionare, Fabricare, Vanzare | `/despre#aprovizionare`, `#fabrica`, `#vanzare` |

## Open placeholders

- Founding year; size of the farm today.
- Prices, ingredients, allergens, shelf life, weights of the cheeses, kinds of fruit yogurt, the third fat variant of the milk.
- Opening hours, points of sale, delivery area, minimum order.
- Company registration numbers, certificates and approvals.
- Large, recent photos of the farm, animals, production and packs.

## Decisions

- The texts have no date: figures and the product list carry that note and a request to phone, on the home page too.
- Street: the contact page says Ciobanului nr. 101, the picture at the top of the pages says Izvorului nr. 101. We use the contact page, and say so on `/contact`.
- "13 years ago" is only quoted, never turned into a year.
- Six cheeses are published with the same values, so they stand once above the cards. Mozzarella has a second set of values: shown as a note. Its energy value is left out, because the kJ and kcal figures do not match.
- Sour cream: the product's own page (1000 ml bucket, 180 g cup) comes first, the other packs of the general list in a note.
  The home page gives no fat percentage for it, because the general list also has a 14% kind.
- Left out: general health and nutrition text, and the word "ecologic", which needs a certificate to be shown.
- Names "Bobalna ®" and "Tarnita" are kept as spelled in the company's list.
- All photos are linked. They are 78 to 198 px wide, so they are drawn close to their real size in cream boxes.
- `public/images/`: the logo redrawn as vector, our own drawings (`munte.svg`, `lapte.svg`) and the share image.
- Colours: purple, blue and sun orange of the logo. The motif is the logo's ridge and sun, once, on the first screen.

## For the next site

- No usable photo for the first screen: a flat drawing based on the logo works, and an SVG with `preserveAspectRatio="... slice"` stays sharp at every width.
- Cut-out photos with a baked-in background: give the box behind them that exact colour and the edge disappears.
- A multi-coloured logo: enlarge it, sort the pixels by nearest colour, and trace each colour separately with `potrace`.
- Take a free port from the system (bind to port 0) instead of guessing one: other sites are served at the same time.
- The third fat content of the milk is written "1,%" in the original list. The page asks visitors to phone.
