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
- The work point in Cluj-Napoca (Str. Kelemen Lajos nr. 2) stands only in the 2013 catalogue, not on the contact page.
- Prices, current range and colours, execution times, warranty conditions.
- Years of the reference works and size of the team.
- Thickness and sizes of copper sheet; sizes and operation of the industrial doors.
- The opening hours are undated: the page asks visitors to phone first.

## Sources that differ

- Founded in 1993 (Despre noi); Lindab products since 1999 (product pages, catalogue). Both are shown, each with its meaning. The product pages say "over 6 years" with Lindab and Despre noi "over 10": no number of years is given here.
- Bramac, Tondach, Barlinek, parquet, wooden doors and solar panels are only in the 2013 catalogue, so they are left out. So are its PVC membrane, translucent profiles, skylights and stairs.
- The site does not say what Ruukki, Slama and Impro supply. Only their logos are shown, as on the original home page.
- Tinsmith elements, cladding, light profiles and industrial doors have only a title on the web pages. Their text comes from the catalogue (pages 8 and 14 to 18).
- The seismic claim on the light construction page is in the firm's own quoted word ("antiseismica"). The page gives no wider safety promise.

## Notes

- Page text speaks as "noi". Where a fact comes from the catalogue, the page says "catalogul nostru din 2013"; remarks on what is not published stay in this file.
- Photos are at most 635 px wide. The home page therefore shows four of them in a row, cut as gabled houses after the outline of the logo, instead of one wide picture.
- Linked photos: 97. Nine pictures cut from the catalogue are in `public/images/`. The catalogue stores inverted CMYK JPEGs: take them out with `pdfimages -all`, invert the values, save as CMYK TIFF and let `sharp` convert to sRGB. Colours are then right; `pdfimages -png` gives far too strong ones.
- The logo is traced from page 20 of the catalogue at 1200 dpi (`potrace`).
- Three photos on the original site carry another website's name (`hala2.jpg`, `placari.jpg`, `roto.jpg`). They are not used.
- Only the Salina Turda, the casino in the Central Park and the police school can be recognised (file names, reference list, sign on the building). The other photos have no place in the caption.
- The tile gallery shows 34 of the 58 original photos; near duplicates are left out.
- Code started from the `arnold` branch. New blocks: `Groups`, `Models`, `Documents`, `Partners`; `Split` takes several pictures and a fact list. In `SiteMenu`, a first link followed by two groups needs `grid-column: 1 / -1` on the first item to give two clean columns.

Five photos are cropped copies in `public/images/`, because their edges showed another company's board, a shop sign, scaffolding nets, a camper van or a taxi with a name on it (`image001`, `image003`, `casino`, `image042`, `image071`). Every linked photo was looked at enlarged.

Two reference photos with other companies' signs in the foreground or background (`image004`, `image038`) are not used. The home page shows the plain hall (`image039`) for light structures.
