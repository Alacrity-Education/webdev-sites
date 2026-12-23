# geoconstruct

Redesign prototype for S.C. GEO CONSTRUCT S.R.L. (GeoConstruct), Lindab roofing and light steel construction, Florești, Cluj county. Source: http://www.geoconstruct.ro/ (Romanian, read on 22 and 23 December 2026). `robots.txt` allows everything. There is no terms page; the footer says "© 2013 GeoConstruct". The firm's own catalogue (`assets/pdf/geo.pdf`) is dated 21 February 2013, so what comes from it is shown with that year.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/`: four product photos, both product groups, known works, services, partners, contact |
| Produse | dropdown: `/produse`, then the two groups of the original home and product pages, in their order |
| Constructii rezidentiale (7 items) | `/produse/...`, same names in the address as on the original |
| Constructii industriale (4 items) | `/produse/...`, same names in the address |
| 11 tile models and the PLX sheet, one page each | sections on the tile page and the standing seam page |
| Servicii | `/servicii`; its nine photos lead to the product pages |
| Despre noi | `/despre-noi`: text, reference works (`#lucrari`), diplomas, catalogue |
| Contact | `/contact` |
| Lindab colour configurator | link to the official product page |
| Search box | left out: 16 pages, all in the menu |

## Open placeholders

- Fiscal code and trade register number.
- The work point in Cluj-Napoca (Str. Kelemen Lajos nr. 2) is named in the 2013 catalogue. Question: is it still open?
- Prices, current range and colours, execution times, warranty conditions.
- Years of the reference works and size of the team.
- Thickness and sizes of copper sheet; sizes and operation of the industrial doors.
- Opening hours: the page asks visitors to phone first.

## Questions for the firm

- For how many years has the firm worked with Lindab? The pages show 1993 (founding) and 1999 (Lindab products), each with its meaning.
- Does the firm still sell what is only in the 2013 catalogue: Bramac, Tondach, Barlinek, parquet, wooden doors, solar panels, PVC membrane, translucent profiles, skylights and stairs? They are left out until then.
- What do Ruukki, Slama and Impro supply? Only their logos are shown, as on the original home page.
- Is the text about tinsmith elements, cladding, light profiles and industrial doors, taken from the catalogue (pages 8 and 14 to 18), still right?
- The seismic claim on the light construction page is in the firm's own quoted word ("antiseismica"). Is there a document for it?

## Notes

- Page text speaks as "noi". Where a fact comes from the catalogue, the page says "catalogul nostru din 2013"; questions stay in this file.
- Photos are at most 635 px wide. The home page therefore shows four of them in a row, cut as gabled houses after the outline of the logo, instead of one wide picture.
- Linked photos: 97. Nine pictures cut from the catalogue are in `public/images/`. The catalogue stores inverted CMYK JPEGs: take them out with `pdfimages -all`, invert the values, save as CMYK TIFF and let `sharp` convert to sRGB. Colours are then right; `pdfimages -png` gives far too strong ones.
- The logo is traced from page 20 of the catalogue at 1200 dpi (`potrace`).
- Three photos (`hala2.jpg`, `placari.jpg`, `roto.jpg`) are not used. Question: can the firm send its own for halls, cladding and roof windows?
- Only the Salina Turda, the casino in the Central Park and the police school can be recognised (file names, reference list, sign on the building). The other photos have no place in the caption.
- The tile gallery shows 34 of the 58 original photos; near duplicates are left out.
- Code started from the `arnold` branch. New blocks: `Groups`, `Models`, `Documents`, `Partners`; `Split` takes several pictures and a fact list. In `SiteMenu`, a first link followed by two groups needs `grid-column: 1 / -1` on the first item to give two clean columns.

Five photos are cropped copies in `public/images/`, because their edges showed another company's board, a shop sign, scaffolding nets, a camper van or a taxi with a name on it (`image001`, `image003`, `casino`, `image042`, `image071`). Every linked photo was looked at enlarged.

Two reference photos with other companies' signs in the foreground or background (`image004`, `image038`) are not used. The home page shows the plain hall (`image039`) for light structures.
