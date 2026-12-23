# lactoha (LACTOHA SRL, Zărnești, Brașov)

Source: https://lactoha.ro/, read on 23 December 2026. robots.txt answers 404; no ban on reuse
was found. Romanian only.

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
- Prices, ingredients, allergens, shelf life, weights of the cheeses, kinds of fruit yogurt.
- Opening hours, points of sale, delivery area, minimum order.
- Company registration numbers, certificates and approvals.
- Large photos of the farm, animals, production and packs.

## Decisions

- The product list carries a request to phone. The history is told without the size of the farm.
- Street: Ciobanului nr. 101, from the contact page, with a request to confirm by phone before a visit.
- The values of the cheeses stand once above the cards, "except Mozzarella"; its card sends to the label. A statement over a list needs its exception in the same sentence.
- Sour cream: the product's own page (1000 ml bucket, 180 g cup) comes first, the other packs and the 14% kind in a note.
- The texts describe the products, without health text. "Ecologic" needs a certificate.
- Names "Bobalna ®" and "Tarnita" are kept as spelled in the company's list.
- All photos are linked. They are 78 to 198 px wide, so cream boxes show them close to that size.
- `public/images/`: the logo redrawn as vector, our own drawings (`munte.svg`, `lapte.svg`) and the share image.
- Colours: purple, blue and sun orange of the logo. The motif is the logo's ridge and sun, once, on the first screen.

## Questions for the company

- Which street address should visitors use: Ciobanului nr. 101 or Izvorului nr. 101?
- What is the size of the farm (cattle, sheep, pasture) and how many collection centres are there?
- In which year was the company founded?
- Which fat content and storage temperature does the Mozzarella type have?
- Which fat contents does the milk come in?
- Does the company hold an organic certificate?

## For the next site

- A first screen without a photo: a flat drawing based on the logo works, and an SVG with `preserveAspectRatio="... slice"` stays sharp at every width.
- Cut-out photos with a baked-in background: give the box behind them that exact colour and the edge disappears.
- A multi-coloured logo: enlarge it, sort the pixels by nearest colour, and trace each colour separately with `potrace`.
- Take a free port from the system (bind to port 0) instead of guessing one: other sites are served at the same time.
