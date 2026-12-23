# picoral (www.picoral.ro)

Romanian only, 13 pages.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Produse | dropdown "Produse", with "Toate produsele" (`/produse`) first |
| Sidebar: Carton ondulat, Separatoare carton, Cutii carton, Ladite carton, Paleti lemn | one page each, in the same dropdown and order |
| Sidebar, under Cutii carton: Cutii clasice, stantate, caserate | sections of `/cutii-carton` |
| Contact | `/contact` |
| Cerere oferta (form in the right column) | not copied: `/contact#oferta` offers phone, a prepared e-mail and a link to the official site |
| Harta site | the footer lists every page |
| Bank accounts on Contact | link to the official contact page, with a request to confirm by phone |

## Open placeholders

- Opening hours. Prices, minimum order, lead times and delivery area.
- ISO 9001: number, date and validity of the certificate.
- Photos of the firm, its warehouse and its deliveries.

## Choices and differences

- Every page ends with a request to check by phone. To confirm with the firm: the pallet capacity (10.000 a month).
- Sections without a photo of their own have none: a photo with another company's brand is not used.
- Three years, all kept: founded 1992, active from 2001, cardboard packaging from 2003.
- Left out: comparisons with other producers' prices, the statement about the European Union, the header collage.
- Where exactly is Str. Prieteniei nr. 18? A map link can be added when the firm confirms the point.
- Which dimensions do the crates come in? The page asks for them in the offer request.
- The logo is redrawn from the 121 px original: strokes as curves, lettering traced.

## For the next site

- Photos of 150 px or less look right beside text in a card, at their own size, on white. Larger pictures here are our own drawings.
- `src/drawings/iso.tsx` draws isometric boxes, crates, sheets, dividers and pallets from centimetres and works out the viewBox. `src/drawings/Board.tsx` draws sections of corrugated board from the flute thickness.
- An e-mail link can carry the list of data a firm needs for an offer (`src/blocks/Offer.tsx`), which replaces a form without a server.
- To show a sub-list directly under its parent link in `SiteMenu`, hide `.sm-group-title` visually and indent the group's links.
