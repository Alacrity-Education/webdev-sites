# ebactehnic

Source: https://ebactehnic.ro/ (read on 23 December 2026). In Romanian: four menu items and a product
catalogue with 8 groups and 105 products.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | Acasă `/` |
| Catalog Online | dropdown with the eight groups and their subgroups; `/catalog` |
| MAKITA, 8 subgroups | `/catalog/makita`, one section per subgroup |
| HITACHI, 3 subgroups with products | `/catalog/hitachi` |
| TOPEX, 3 subgroups | `/catalog/topex`; products that differ only in size share a card |
| STONE, 4 subgroups | `/catalog/stone` |
| ENAR, 4 subgroups | `/catalog/enar`; the three kinds of poker vibrator are three products |
| FEIN, 1 subgroup | `/catalog/fein` |
| Organe de asamblare, 5 subgroups | `/catalog/organe-de-asamblare`, with a size picker |
| Generatoare | `/catalog/generatoare`, sections by the kind given in the product names |
| Afiseaza toate produsele | `/catalog` |
| Cauta, Cautare produs, Cautare avansata | `/cautare` |
| Contact (with a form) | `/contact`; the form is linked, not copied |

## Content choices

- Texts are the company's own, with diacritics added. The four Hitachi texts are translated from English.
- Topex products have a name and a photo, so they have no page of their own.
- Units: speeds are "rot./min", strokes and blows "/min".
- Left out until confirmed: the frequency row of the two screeds, the working depth of the rammers, the packed
  dimensions of the HX 6000-2, the normal duty current of the VX 170/4I, the electrode note of the VX 180/4 DE
  (its table gives the types).
- A linked photo that does not load leaves an empty frame with its name (`src/components/Photo.tsx`).
- The search also reads the engine and the fuel, so "Honda" and "diesel" give results.
- Photos and the logo are linked at their own size.
- Test this site with linked photos off (`PHOTOS=off`, and `crawl.mjs` without its photo step): the folders that hold
  them are closed to automated tools in robots.txt.

## Open placeholders and questions for the company

- What are the opening hours?
- Which address should customers use, and is there a map point for it?
- Is 0722 245 815 a fax number, or also a mobile number?
- Which models are still on sale, and which newer ones should be added?
- What does the asterisk after HR3000C, HR5001C and JS3200 mean?
- What are the vibration frequencies of QZGH, QZE, QXGH and QXE, and the working depths of XH 670, 730 and 840?
- What is the normal duty current of the VX 170/4I, and which electrodes suit the VX 180/4 DE?
- Which delivery, service and warranty terms apply?

## For the next site

- `serve.mjs` does not say when its port is taken: ask the system for a free port and compare the page title before testing.
- Old catalogues without diacritics: a word list plus a short list of phrases corrected 100 products in one run;
  read every distinct line once afterwards.
- Check by script that every figure of the new catalogue stands in the text of the same product, and count the sizes.
- CSS classes beat SVG attributes: a drawing with its own scale needs `style={{ strokeWidth, fontSize }}`.
- `font-variant-numeric: tabular-nums` widens commas and points in Schibsted Grotesk; leave it off.
- Layout tests without the real photos: answer image requests with an SVG of the published size.
