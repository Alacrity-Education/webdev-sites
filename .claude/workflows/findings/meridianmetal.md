# meridianmetal

Redesign prototype for MERIDIAN METAL SRL (Meridian Metal), Hunedoara: industrial adhesives, sealants, greases, cleaners and technical sprays.
Source: https://meridianmetal.ro/ (Romanian and German, read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Produse / Produkte (home) | `/`, `/de`: search and a shelf with every category; `/produse`, `/de/produkte` |
| Categorii, 11 in the side column | Dropdown "Produse", same order; one page each under `/produse/` |
| Kategorien, 10 in the side column | Dropdown "Produkte", same order; one page each under `/de/produkte/` |
| Tabel (under the cyanoacrylates) | `#tabel` on the cyanoacrylates page, both languages, and in the dropdown |
| Despre noi / Über uns | `/despre-noi`, `/de/ueber-uns` |
| Contact | `/contact`, `/de/kontakt` |
| Search box | Home page and list of products; a filter on every category |
| Language flags | RO / DE switch in the bar, to the same category |
| Contact form | `tel:` and `mailto:` links, and a list of ticked articles sent from the visitor's own e-mail |

"Fluide speciale" has no German category: the switch leads to the list of products.

## Open placeholders

- Presentation of the company (`/despre-noi`, `/de/ueber-uns`).
- Opening hours, tax code and trade register number (`/contact`, `/de/kontakt`).

## Questions for the company

- Which opening hours apply?
- What should "Despre noi" say: year, activity, customers, team?
- Which logo file and colours should be used? The name is set in type here and the colours are provisional.
- May the logo and the product photos be used?
- Are all 351 products available, and are there prices, delivery and payment terms to publish?
- Which manufacturer's names may be shown beside the LOS, MCL, NM and RGD articles?
- Which flammability class does LOS 9100 have?
- Which temperature ranges and yields apply to LOS 105, LOS 207, LOS 415, LOS 430, NM 3120, NM 3260 and NM 3330?
- Which temperature ranges apply to LOS 420, LOS 425, LOS 435, LOS 445, LOS 450, LOS 455, LOS 478, LOS 480 and LOS 492?
- Which contents do the sets LOS 379 and LOS 384 and the bottle LOS 12-200 have?
- Is the product "Adeziv sticlă / metal" LOS 302 or NM 3330, and which article number does the 114 g tube of LOS 362 HT have?
- Is the fax still in use?

## Choices

- No photos: `robots.txt` keeps `/images/` and `/media/` closed to robots, so none were opened, linked or copied. The containers in `public/desene` are our own drawings, one for each category.
- Colours: cobalt, with amber only for the line of adhesive under the name and the shelf.
- Texts are the company's, with Romanian diacritics and split words repaired. Temperature, colour, pH, dilution, smell and yield were taken out of the text into labelled lines. Packaging is translated into Romanian.
- Large categories are divided into groups by use (our own division, `groups` in `content/catalog`).
- LOS 207 and LOS 105 use the lower temperature limit of the German page. LOS 214 (DIN 4102 class B1) is worded as on the German page.
- A request to phone first for stock, price and technical data stands at the top of every category, and again above the cyanoacrylate table and the temperature chart, which links open directly.

## Notes for the next site

- `content/catalog/<lang>.json` holds the products; `src/app/(ro)/[...slug]` makes one page per category from it.
- `src/components/ProductList.tsx`: products as `<details>` rows with a filter; `#p<id>` opens a row, so search results lead straight to a product.
- `src/components/Search.tsx` loads the catalogue only when the visitor starts to type, puts exact codes first and ignores diacritics and word endings.
- `src/components/TempChart.tsx` draws working temperatures as bars from the same data.
- When a long text is retyped with diacritics, compare it with the source after removing diacritics and spaces: every real difference shows in one short list.
