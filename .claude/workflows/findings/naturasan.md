# naturasan

Redesign prototype for Naturasan (NATURASAN SRL), importer of household and building products, commune of Vama, Suceava county.
Source: https://naturasan.ro/ (Romanian, read on 23 December 2026): home, contact, 94 product pages, 13 PDF leaflets.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Side list "Categorii de produse", 13 groups with their products | Dropdown "Produse", same order, with `/produse` first; one page per category, `/produse/<category>`; one page per product, `/produse/<category>/<product>` |
| Home | `/` |
| Despre noi (footer), "Compania" panel | `/despre-noi` |
| Noutăți (footer) | Left out |
| Contact, "Harta" | `/contact`, with the map at `#harta` |
| "Descărcați pliantele în format PDF", 13 files | `/pliante`, and a link on each category page |
| "Cum cumpăr?" | Home page, last section; contact page |
| "Produsul lunii" | Left out |
| "Nume de prestigiu din Europa" | Home page and `/despre-noi` |

## Open placeholders

- `/despre-noi`: founding year, tax code, trade register number.
- `/contact`: prices, delivery area and cost, minimum order, payment methods.

## Questions for the company

- Is 0756 066 810 the number for orders now, at any hour?
- Which opening hours apply now?
- Which products and packages are in the current range? The product pages use the 2007 catalogue and say so.
- How many Sauro discs are in a package, for each type, and how many 750 ml boxes of Onda Verde?
- Is the neutral anti-mould silicone available, and what is its technical sheet?
- Is the gas leak detector from the special chemicals leaflet still sold?
- Which suppliers should be named? Are there safety data sheets to link?
- Are there photos of the depot?

## Sources and choices

- `content/products/*.json` holds one file per category: name in Romanian, name on the package, one line, description, packages. The descriptions are the company's own, adapted to sentence case.
- The gel for blocked sinks comes from page 4 of the biological hygiene leaflet, and so do the tablets for chemical toilets (page 5). The colours of the wood gel and the five reasons for Fernovus stand in pictures on the product pages.
- The logo is traced with `potrace` from a 1200 dpi render of a leaflet. The long bar of its "t" became the shelf on which products stand on the category and product pages.
- Home page: the green and the cream of the logo side by side, then the categories grouped by the work to be done (`src/blocks/Uses.tsx`), the suppliers, and how to buy beside the road sketch (`src/blocks/Visit.tsx`).
- Pack counts for four Sauro discs and for the 750 ml paint stripper are left to the order.
- One trimmed product picture for each category is in `public/images/raft/`. All other product photos are linked.
- The map is redrawn from the sketch the company publishes; it is not to scale and says so.

## Notes for the next site

- Small packshots (300 px) look good when they all stand on one line at the bottom of equal boxes, never enlarged. Trim them (`magick -trim`), or the white margins leave them floating.
- A catalogue of about 100 products needs only one data file per category and two routes. The build stays under 15 seconds.
- Text in capitals converts well with a small script: lower case every word of three letters or more, except a list of abbreviations.
- Table cells with several lines hold several packages: split them on `<br>` before copying, or quantities and packages no longer match.
- A logo plate as tall as the header needs a smaller header under 480 px, or the menu button leaves the screen.
