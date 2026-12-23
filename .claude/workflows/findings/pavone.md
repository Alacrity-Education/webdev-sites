# pavone

Redesign prototype for PAVONE IMPEX S.R.L., Slatina, Olt county: industrial valves, flanges, fittings and
consumables, joinery, floor coverings, finishing materials, building services, green space works.
Source: http://pavone.ro/ (Romanian only, read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` (the name in the bar, and the footer) |
| Instalatii industriale: Flanse, Fitinguri, Robineti industriali, Consumabile | Dropdown with the same four: `/flanse`, `/fitinguri`, `/robineti-industriali`, `/consumabile` |
| Tamplarie | `/tamplarie` |
| Mocheta | `/mocheta` |
| Spatii verzi | `/spatii-verzi` |
| Materiale | `/materiale` |
| Instalatii | `/instalatii` |
| Footer and side list: Despre noi, Portofoliu, Contact | Dropdown "Firma": `/despre-noi`, `/portofoliu`, `/contact` |
| Harta site | The footer lists every page |
| Side list "Categorii de produse", nine tiles on the home page | Home page, two groups of links |
| Contact form | `tel:` and `mailto:` links with the questions already written |

## Open placeholders

- Technical data for valves (`/robineti-industriali`).
- Photos and years of the works (`/portofoliu`).
- Opening hours, tax code and trade register number (`/contact`).

## Questions for the company

- Which opening hours apply now?
- Which logo file and colours should be used? The name is set in type here and the colours are provisional.
- Which photos of products and works may be used, and from which place and year is each work?
- Which transport, discount, payment and guarantee terms apply now?
- Which diameters, materials and producers are available for valves, flanges and fittings?
- Is pavone_office@yahoo.com the address for requests for offers?

## Choices

- No photos: `robots.txt` keeps `/images/` closed to robots, so none were opened, linked or copied. All pictures are our own drawings in `public/desene`. Those of flanges and fittings show only the type of part, and the page says so.
- Names of valves are the company's, with Romanian diacritics added. The groups follow the word in the name (sertar, sferă, ventil, reținere, clapă fluture, cep).
- The commercial terms stand under a request to phone first.
- Colours: peacock blue-green, after the name, with brass. No red, which two finished sites of this trade use.

## Notes for the next site

- `src/blocks/Picker.tsx`, `src/components/OfferBar.tsx`, `src/utilities/offerList.ts`: visitors tick products on any page and get one e-mail with the list. No server; the list stays in the browser tab. Over about 1900 characters the e-mail link would fail in some mail programs, so a long list is copied for pasting instead. Useful for any trader without prices online.
- The drawing across the home page is one wide SVG, centred and cut at the edges. Its labels are HTML links placed from the middle with `calc()`, so they stay on the parts at every width.
- `menu-test.mjs` passes when the bar runs past the content column. Compare the right edge of the last button with the row at 1280 and 1440 px.
