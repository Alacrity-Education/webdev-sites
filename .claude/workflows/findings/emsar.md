# emsar

Source: https://emsar.ro/. Small static site in Romanian: 5 menu items and a right column with
13 product categories.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | Acasă `/` |
| Despre noi | `/despre-noi` |
| Produse | Produse (dropdown), "Toate produsele" `/produse`: every product on one page, with a filter |
| Catalog on-line | see the questions |
| Contact | `/contact`, with the service company at `/contact#service` |
| Sticlarie de laborator (two pages: uz general, gradata si cotata) | `/produse/sticlarie`, three sections |
| Material filtrant | `/produse/material-filtrant` |
| Microbiologie | `/produse/microbiologie` |
| Dozatoare volumetrice | `/produse/dozatoare-volumetrice` |
| Produse din portelan | `/produse/produse-din-portelan` |
| Instrumentar de laborator | `/produse/instrumentar` |
| Material din cauciuc | `/produse/material-din-cauciuc` |
| Materiale de referinta | `/produse/materiale-de-referinta` |
| Sisteme pentru analiza apei | `/produse/analiza-apei` |
| Aparatura uzuala de laborator | `/produse/aparatura` |
| Reactivi de laborator | `/produse/reactivi` |
| Diverse | `/produse/diverse` |
| Consumabile unica utilizare | `/produse/consumabile` |
| Furnizori si parteneri (Cytiva) | home page; the distributed brands are on `/despre-noi` |
| Certificare ISO 9001 (two PDF files) | `/despre-noi`, linked with their validity |

New page: `/cerere-oferta`, the ticked products as an e-mail from the visitor's own mail program.

## Decisions

- Colours: the lime green of the site's active tab, a dark green for text, near-black from the logo.
- The symbol of the logo (a sample disc and three reflected beams) is the only drawing: first screen, icon, share picture.
- The logo is redrawn as SVG: the symbol from its coordinates, the letters from a metric twin of Times Bold.
- Photos are linked and shown at their own size. Reagents and disposables use the symbol of the logo instead of a photo.
- Product names are as published, with Romanian letters. `prefix` in `content/catalog/` completes a name in the request ("Membrane filtrante din PTFE").

## Placeholders

- Opening hours (`/contact`).
- List of reagents (`/produse/reactivi`).
- Equipment covered by the service (`/contact#service`).

## Questions for the firm

- Which opening hours apply?
- What does the service cover, and for which equipment?
- Which quality certificate should the page name?
- Which phone numbers and e-mail addresses should visitors use?
- Which brands should the list of suppliers name?
- Which reagents and which disposables are supplied?
- Should the new site link to an on-line catalogue, and at which address?

## For the next site

- With a range of about 90 names and no prices, one page of tick boxes with a filter replaces many clicks. `PickList.tsx`, `Finder.tsx` and `request.ts` work without a server.
- A Romanian product filter needs more than cut endings: "-tor" and "-toare" ("cuptor", "cuptoare") share no simple stem, and the words "de", "din" and "cu" are better left out.
- Photos under 200 px fit rows with a picture on the left; a drawing from the logo carries the first screen.
- For a panel with 14 links in two columns, add `grid-auto-flow: column` and `grid-template-rows: repeat(7, auto)`, so the original order reads downwards.
