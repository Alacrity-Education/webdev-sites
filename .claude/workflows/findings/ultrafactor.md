# ultrafactor

Source: https://www.ultrafactor.ro/ (read on 23 December 2026). Romanian only, about 45 product and information pages.
`robots.txt` answers 200 and is empty. No terms page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| HOME | Acasă (dropdown), "Prima pagină" `/` |
| Contact (under HOME) | top-level Contact `/contact` |
| Despre noi | `/despre-noi` |
| Harta site | `/harta-site`, drawn from the menu data |
| Promoții | `/promotii` |
| PRODUSE, Imprimante: Godex, Zebra | `/produse/imprimante-godex` with one page per model, `/produse/imprimante-zebra` |
| Cititoare: cu fir, mobile | `/produse/cititoare`, `/produse/cititoare-mobile` |
| Aplicatoare manuale, Aplicator electric | `/produse/aplicatoare-manuale`, `/produse/aplicator-electric` |
| Roluitoare etichete, Marcatoare preț | `/produse/roluitoare`, `/produse/marcatoare-pret` |
| Sistem imprimare, Sistem cântărire | `/produse/sistem-imprimare`, `/produse/greutate-variabila` |
| Sticle borcane | `/produse/aplicator-sticle-borcane` |
| SOLUȚII, Aplicator linie | `/solutii/aplicator-linie` (AG2000, and AG1000 from the home page) |
| Etichete pomi, Funerare | `/solutii/etichete-pomi`, `/solutii/panglici-funerare` |
| Greutate variabilă | same page as Sistem cântărire, as in the original |
| Cutter stacker, Tipărire AWB, Etichetare catering | `/solutii/cutter-stacker`, `/solutii/awb`, `/solutii/catering` |
| CONSUMABILE: Etichete, Riboane, Creioane curățare | `/consumabile/etichete`, `/consumabile/riboane`, `/consumabile/curatare-cap` |
| SERVICII: Consultanță | `/servicii/consultanta` |
| AJUTOR: Suport tehnic | `/ajutor/suport`: manuals and films; drivers and older models link to the company's page |
| Despre barcode | external link to the company's own page |
| Caracter de control | `/ajutor/cifra-de-control`, a calculator in the browser |
| Generator (page of the maker) | not linked: that address gives no page text without its own application |
| CONTACT | `/contact` |
| Home page only: SGR, saci, gestiune | added to Soluții |
| Home page only: guide by volume, label programs | added to Ajutor |

## Content choices

- Technical data come from the page of each model. The comparison table uses the same figures, so the two always agree.
- Prices are those of the home page and the promotions page, shown with a request to confirm by phone.
- Manuals that were opened and are in English say so in the link. The manuals of T20, ZX420 and ZX1000i were not opened.
- Stock is shown as the company marks it, always with "confirmați la telefon".
- The 76 label sizes are in `content/globals/sizes.json`. The size finder draws the chosen label at scale and puts it in the request.
- Copies in git: two ribbon photos (resized), the plant label and the ribbon table photos (borders cropped), the AG2000 photo (sticker covered), the logo (traced). All other photos are linked.
- Pictures with much text in them, and pictures that show people, are not used.

## Questions for the firm

- Which prices apply now, and until when? The site shows GS220, EZ DT2, G300, the AWB printer, the printer for sacks and the ZX1200i + GS220 package.
- Is the G300 offer valid for the GE300 too?
- Which scanner, terminal and Zebra models can be ordered today?
- Printing speed and memory of EZ DT2, GE300, EZ2250i and ZX1200i: which figures should be shown?
- How many characters does the price marker 2112 print, and does the EZ6200+ come with Ethernet?
- What are the delivery terms, payment methods and service conditions?
- Which model is the AWB printer?
- What are the opening hours between 24 December and 7 January?
- Are there larger photos of the printers, of the shop and of the stock?

## For the next site

- Catalogue pages as plain blocks (`src/blocks/RenderBlocks.tsx`): `products`, `specs`, `table`, `steps`, `prices`, `cards`. One template serves 44 pages.
- `:has(> :nth-child(4):last-child)` avoids a row of three and one left over.
- `object-fit: scale-down` keeps small product photos at their own size in equal boxes.
- Joining "a × b" with no-break spaces is right for numbers only; with words the line cannot break and widens the page.
- A logo whose letters fade from dark to light: compare each pixel with the expected grey of its column, then trace.
- A loop that runs `identify` or `curl` inside `while read` needs its list on another file descriptor (`<&3`), or the command eats the list.
- Compare the price list with the whole promotions page: packages stand below the first offer. Look inside each PDF before naming its link: a file can be a data sheet, or in another language.
