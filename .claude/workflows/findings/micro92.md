# micro92 (MICRO 92, București)

Source: http://micro92.ro/. The pages here are in Romanian; `/contact` links to the English contact page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi`; the start page is `/` |
| Produse (dropdown) | dropdown, with `/produse` ("Toate produsele") first |
| – instalații de ridicat | `/produse/instalatii-de-ridicat` |
| – sisteme de alimentare | `/produse/sisteme-de-alimentare` |
| – căi de rulare | `/produse/cai-de-rulare`, with `/produse/sine-de-rulare` and `/produse/bride` under it |
| – radiocomenzi și anemometre | `/produse/radiocomenzi`, with one page per model |
| – sisteme de organizare | `/produse/sisteme-de-organizare` |
| – conveioare | `/produse/conveioare` |
| Furnizori | `/furnizori` |
| Clienți | `/clienti` |
| Contact | `/contact` |

## Choices

- Code skeleton from `site/agrimex`, menu from `parts/`. New blocks: `Legend`, `Steps`, `Systems`, `Cards`, `Table`, `Rails`, `Specs`, `Feature`, `Photos`, `Suppliers`, `Names`.
- One drawing (`src/components/Hall.tsx`) shows a hall with the six product groups, numbered. The home page shows all of it, each product page its own part.
- Logo redrawn as SVG. Its cable and arrow return under the project steps and in the footer.
- Rail profiles are drawn from the published dimensions, all at one scale. The table holds the figures.
- Radio control data come from the Itowa sheets published by the company. Sheets with a print date carry it in the heading. The ISO mark on the sheets belongs to Itowa and is not shown.
- Photographs are cropped or converted copies. The radio control pictures from the data sheets have a white background or corner. Small ones are shown close to their own size.
- The supplier list carries its date (May 2010), the client list its year (2008): the dates of the published files.
- Only the general phone, fax and e-mail address are shown.
- ISCIR: the company helps obtain operating permits; the site does not say that it holds one.

## Placeholders on the site

- Full company name, tax code, registry number, history (`/despre-noi`)
- ISCIR authorisations with number and validity (`/despre-noi`)
- Opening hours and billing data (`/contact`)
- Technical data for lifting gear, power supply, workstations and conveyors; photos of conveyors (product pages)

## For the next site

- A single drawing cut into parts by `viewBox` illustrates many pages. Hide the neighbouring parts, or cut-off pieces look like faults.
- Numbers in a drawing need to grow on phones: `scale` on the SVG group does it.
- Dimensions given in a drawing can be redrawn as SVG from a small function, so all profiles share one scale.

## Questions for the company

- Which products, radio control models and suppliers should be shown?
- Which clients or works may be shown, with which year?
- Which ISCIR authorisations does the company hold, and until when?
- Full company name, tax code, opening hours, contact person for offers?
- Are there larger photos of installed works, especially conveyors?
- Which pages are wanted in English?
