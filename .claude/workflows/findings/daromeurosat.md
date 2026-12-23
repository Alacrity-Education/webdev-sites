# daromeurosat

Prototype for Darom Eurosat, road haulier. Source: https://daromeurosat.ro/ (seven pages, Romanian), read on 23 December 2026. There is no `robots.txt`, no terms page and no reuse notice; the footer says "Copyright 2014".

## Original menu

Flat, five items, one language.

| Original item | Here |
| --- | --- |
| Home | `/` ("Acasă") |
| Despre Noi (same page as Home) | `/despre-noi` |
| Servicii, a page with three buttons | "Servicii" group; its page is `/servicii` |
| - servicii de transport rutier marfa | `/servicii#transport` |
| - servicii de logistica si manipulare | `/servicii#logistica` |
| - servicii de service auto | `/servicii#service` |
| Parc Auto | `/parc-auto` |
| Contact | `/contact`; the order form is replaced by phone numbers and an e-mail with the order's headings |

## Facts and choices

- The source has no dates except "2014". Insurance (100.000 EUR), GPS, routes and vehicle types are shown with a request to phone first.
- "Over 10 years of experience" is left out because it is undated.
- The fleet page speaks of 24-tonne trucks used mostly for clothing; the home and transport pages list refrigerated, mega, curtain-sided, oversize and ADR. Both are shown, neither as a total.
- Two sentences of the transport page use another company name. It is not used here.
- The site gives a street and number without a town. The brief says Pitești, Argeș; the pages do not state it, so there is no map link.
- The site never writes the legal form (SRL); the name is shown as "Darom Eurosat".
- One-line explanations of the freight types are general definitions, not the company's text.
- The list of what to prepare for an order is ours.

## Pictures and drawing

- Photos are linked and shown at their published size (347 or 201 px wide); larger ones do not exist on the site. Two stock pictures (a sky, office towers) are not used.
- `public/harta.svg` is our own drawing from Natural Earth data (public domain). Europe is one shape without inner borders. Russia is cut along the Urals.
- `public/brand/harta-transport.png` is the share image, made from the same map.
- The cut ring around the service names comes from the original service buttons. Navy #003366 is the colour of those buttons, blue #006cad that of the name. There is no logo file, so the name is set as text.

## Open placeholders

- Town, postcode, tax code (CUI) and trade register number.
- Opening hours of the warehouse, workshop and tyre shop.
- Number of vehicles, models, loading dimensions.
- Larger photos and a logo.

## For the next site

- When all photos are tiny, a map of the area served makes a first screen that says something true about a haulier. Merge the countries that need no label into one shape: the file stays small and no border has to be chosen.
- An SVG with `overflow: visible` and data wider than its `viewBox` fills any screen width beside a text column.
- A row of photos kept at their published size wraps between phone and desktop widths. Give it a grid with columns in proportion to the photo widths.
