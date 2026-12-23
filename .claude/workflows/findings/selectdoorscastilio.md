# selectdoorscastilio

Redesign proposal for SELECT DOORS CASTILIO SRL, Voluntari (Ilfov): importer and distributor of Kastilio metal and interior doors.
Source: https://selectdoorscastilio.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Produse, with a side list on the product pages | `/produse`; the menu group has the side list as two columns of links |
| Usi Metalice, 12 ranges | `/produse/usi-metalice`, a section each, in the original order |
| Usi de interior, 6 ranges | `/produse/usi-de-interior`, a section each; "cu vitralii" has no models on the original and says so |
| Accesorii Usi (no products on the original) | `/produse#accesorii`, with the sales phones |
| Informatii utile, two articles | menu group: `/informatii-utile/instructiuni-de-montaj`, `/informatii-utile/instructiuni-de-utilizare` |
| Distribuitori | `/distribuitori`, with a county picker |
| Contact | `/contact`; the form is linked, not copied |
| Termeni, Confidentialitate, Cookie | footer links to the official pages |

## To be supplied by the firm

- logo as a file (the name is set in type here) and the photos of the models
- opening hours, prices, dimensions of each model, stock
- length and conditions of the guarantee
- whether it delivers or fits, and how to become a distributor
- names of the colours C1, C2, C3, U1, U2, UA and UB
- the remaining models: 5 metal doors with two locks and 3 interior doors with glass
- whether the distributors' list and the technical approval of 2011 are still current

## Choices

- `robots.txt` closes `/app/` and `/?page=`. Product photos, logo and the later list pages are there: they were not opened, copied or linked as images. Each range links to its official page instead.
- Colours: the yellow of the paper of the published door drawing, and the dark red and slate found in the site's own HTML.
- First screen: the cutaway door from the published fitting sheet, cut out of the scan; lines and numbers are redrawn as SVG at the same places (`src/components/Cutaway.tsx`).
- `DoorDrawing.tsx` draws a door for each range and shows only what the range's name says: locks, leaves, glass, published measure.
- The home page of the original says both "founded in 2007" and "20 years of experience", with no date: only the year is used. "Leader" claims are left out.
- Core of the interior doors: "solid wood structure" on Despre noi, wood frame with paper honeycomb in the 2011 approval. Both are given on the page.
- `montaj-detaliu-3.webp` is cut again from the scan, with the whole drawing in the frame and the stamp left out.
- Locks: 5 points on Despre noi, three groups of points on the fitting sketch. Both are given.
- Address: Bd. Voluntari as on Contact; the legal pages say Șos. Voluntari.
- Widths under the doors in the 2011 approval are not legible enough and are left out.

## For the next site

- A scanned leaflet can hold the best picture of the site. Flood-fill the paper with OpenCV, close the mask over thin leader lines, export WebP with transparency, and put the page on the paper's own colour.
- When photos are off limits, a small parametric drawing per range is more useful than an empty box.
- A county picker should list the counties without a distributor too, and send them to the firm's sales phone.
- A helper called from both a server and a client component must not live in the `'use client'` file.
- Compare every cropped drawing with the scan it comes from: a crop had lost the bottom line and one label's leader line.
- A numbered legend in two columns: use CSS `columns`, not a grid with fixed rows, or one long line opens a gap in the other column.
- Two drawings beside a short text leave the text column empty. Give the wrapper `display: contents` and put the second drawing under the text.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources, dates and open points stand here only (official pages read on 23 December 2026).

- `content/globals/ranges.json`
  - Modelul publicat are o yală.
  - Aici sunt 9 dintre cele 14 modele; pe celelalte le găsiți pe site-ul oficial.
  - Firma are această categorie, dar nu a publicat încă modele. Întrebați la departamentul Vânzări, la [0733 988 311](tel:+40733988311).
  - Aici sunt 9 dintre cele 12 modele; pe celelalte le găsiți pe site-ul oficial.
- `content/pages/01-home.json`
  - Desenul și lista: din [instrucțiunile de montaj](/informatii-utile/instructiuni-de-montaj) publicate de firmă.
  - Desene schematice. Modelele se văd în fotografiile de pe site-ul oficial.
  - Kastilio are distribuitori în București și în 28 de județe. Alegeți județul și sunați înainte de drum: lista publicată de firmă nu are dată.
  - Imagini scanate din agrementul tehnic din 2011 publicat de firmă. Nuanțele reale diferă.
- `content/pages/02-despre-noi.json`
  - Descrierea generală a gamei, așa cum o publică firma. Pentru un anumit model, întrebați la Vânzări.
  - Sursa: [Despre noi](https://www.selectdoorscastilio.ro/pagini/despre-noi) și [prima pagină](https://www.selectdoorscastilio.ro/) a site-ului oficial, citit la 23 decembrie 2026. Textul nu are dată.
- `content/pages/03-produse.json`
  - Două familii de uși, împărțite ca pe site-ul firmei. Modelele au coduri; spuneți codul când cereți un preț.
  - La „Produse noi”, site-ul oficial arată două uși metalice: **K-514**, din categoria [cu 2 yale](/produse/usi-metalice#2-yale), și **K-504**, din categoria [cu 1 yală](/produse/usi-metalice#1-yala). Anunțul nu are dată.
  - Firma are și o categorie de accesorii, dar nu a publicat încă produse în ea. Întrebați la departamentul Vânzări, la [0733 988 311](tel:+40733988311) sau [0720 795 533](tel:+40720795533).
  - Firma trebuie să trimită fotografiile modelelor pentru acest site. Prețurile, dimensiunile fiecărui model și stocul nu sunt publicate.
  - Uși metalice și uși de interior Kastilio: categorii, modele și culori publicate de Select Doors Castilio.
- `content/pages/04-produse-usi-metalice.json`
  - Modelele: [lista de uși metalice](https://www.selectdoorscastilio.ro/usi-metalice/c1) de pe site-ul oficial, citit la 23 decembrie 2026. Desenul ușii: schița publicată de firmă la [instrucțiunile de montaj](https://www.selectdoorscastilio.ro/informatii-utile/instuctiuni-de-montaj--5.html). Construcția este descrisă la [Despre noi](/despre-noi).
- `content/pages/05-produse-usi-de-interior.json`
  - Uși pline, cu geam, duble, Lux și Lux Premium. După codul modelului sunt trecute culorile publicate.
  - Codurile cu nume publicat: **S2** stejar închis, **S3** stejar deschis, **S5** alb, **S6** wenge. Pentru C1, C2, C3, U1, U2, UA și UB firma nu publică numele culorii: cereți o fotografie.
  - Imagini scanate din agrementul tehnic AT 001-02/1030-2011, publicat de firmă. Nuanțele reale diferă.
  - Modelele: [lista de uși de interior](https://www.selectdoorscastilio.ro/usi-de-interior/c2) de pe site-ul oficial, citit la 23 decembrie 2026. Agrementul: [pagina 11 din 15](https://www.selectdoorscastilio.ro/data/_editor/agrement%20int%2011%281%29.jpg).
- `content/pages/06-informatii-utile-instructiuni-de-montaj.json`
  - Sursa: [cele patru pagini scanate](https://www.selectdoorscastilio.ro/informatii-utile/instuctiuni-de-montaj--5.html) de pe site-ul oficial, citit la 23 decembrie 2026. Agrementul este din 2011; firma nu publică dacă mai este valabil.
- `content/pages/07-informatii-utile-instructiuni-de-utilizare.json`
  - Firma nu publică durata și condițiile garanției. Cereți-le în scris la cumpărare.
  - Sursa: [Instrucțiuni de utilizare](https://www.selectdoorscastilio.ro/informatii-utile/instructiuni-de-utilizare--4.html) pe site-ul oficial, citit la 23 decembrie 2026.
- `content/pages/08-distribuitori.json`
  - Distribuitori în București și în 28 de județe. Lista publicată de firmă nu are dată, așa că sunați înainte de drum.
  - Sursa: [Distribuitori](https://www.selectdoorscastilio.ro/pagini/distribuitori) pe site-ul oficial, citit la 23 decembrie 2026.
- `content/pages/09-contact.json`
  - Pentru modele, prețuri și comenzi sunați la Vânzări. Firma are și un departament administrativ-contabil.
  - Firma nu publică orele la care este deschis. Sunați înainte să mergeți la sediu.
  - Sursa: [Contact](https://www.selectdoorscastilio.ro/pagini/contact) pe site-ul oficial, citit la 23 decembrie 2026. Paginile legale ale firmei scriu „Șos. Voluntari nr. 106”; aici am folosit adresa de pe pagina de contact.
