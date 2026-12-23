# dataconsult: Data Consult SRL, Brașov

Dealer of sheet-metal machines. Romanian only. 16 pages, plain CSS skeleton taken from micro92.

## Sources

- https://data-consult.ro/ : home page, contact, site map, 31 product pages, 16 PDF brochures (2008 and 2012).
- https://www.langsin.ro/solutii/masini-prima-power : the affiliated company Lang & Sin, for one fact: Data Consult represents Prima Power in Romania.
- Both `robots.txt` files allow reading. No terms page on data-consult.ro.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| home | `/` (logo), text also in `/despre-noi` |
| Mașini de ștanțat: Prezentare, Aplicații, Tehnologie | `/masini-de-stantat`, `#aplicatii`, `#tehnologie` |
| BX, ZX Flex | `/masini-de-stantat/bx`, `/masini-de-stantat/zx-flex` |
| MTX Flex 6, MTX Flex 12 | `/masini-de-stantat/mtx-flex` (same table, differences marked) |
| Automatic Load/Unload, Scule | `/masini-de-stantat/incarcare-automata`, `/masini-de-stantat/scule` |
| Mașini de decupat colțuri: Unghi fix, Unghi variabil, Multi Notcher | `/masini-de-decupat-colturi` with a section for each |
| Prese orizontale Digibend: 200, 400, 800, Scule | `/prese-orizontale-digibend`, one table, `#dimensiuni`, `#scule` |
| Abkanturi servo electrice: 35-130T, 150-200T, 20-100T, 300T, Ergonomic | `/abkanturi-servo-electrice` with a section for each |
| Abkanturi servo hidraulice: H-Brake | `/abkanturi-servo-hidraulice` |
| Ghilotine servo hidraulice: M-Shear, B-Shear, GS-Shear | `/ghilotine-servo-hidraulice` with a section for each |
| Sisteme integrate, Automatizarea producției | `/sisteme-integrate`, `#automatizare` |
| Scule și consumabile (banner) | external link to langsin.ro in the menu |
| contact | `/contact`; the form fields are the lines of a prepared e-mail |
| harta site | the footer repeats the groups |
| link-uri | not carried over: a list of web directories |
| "Documentație" boxes | on each machine and together in `/documentatie` |

## Decisions

- Colours and motif from the logo: red and near-black. The first screen is a flat sheet with notched corners; the company's mark is punched through it. Its four labels (notching, punching, bending, shearing) lead to the machines.
- The logo was redrawn as plain shapes from a 210 px copy. Straight strokes and circles gave a cleaner result than `potrace`.
- Every table of technical data carries its year and a request to confirm.
- Texts available only in English were translated. Slogans and comparisons with other makers were left out; energy and speed gains are attributed to the manufacturer.

## Technical notes

- `Model` keeps each picture at its published size (250 or 460 px); `Hero` uses a narrower plate for small ones.
- Column headings with links need `plain()` before they go into `data-label`, or the phone view shows the marks.
- In the wide dropdown the first group spans two grid rows, so the shorter groups fill the second column.
- Six menu items and a phone number need the 1360 px breakpoint.
- A plate that holds a photo needs `grid-template-columns: minmax(0, 1fr)`: a blocked photo widened the page at 375 px.

## Open placeholder

- Opening hours (`/contact`).

## Questions for the company

- Which makers and models does Data Consult offer today: Euromac, SafanDarley, Prima Power?
- Should Prima Power have its own pages here?
- What are the opening hours, and can customers visit the office?
- Is the fax number still used?
- Which control system do the punching machines come with now?
- Is there a large photograph of a machine installed at a customer?
