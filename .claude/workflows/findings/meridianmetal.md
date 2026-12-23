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
- Which temperature ranges apply to the articles, by data sheet?
- Which yields apply to the foams?
- Which contents do the sets LOS 379 and LOS 384 and the bottle LOS 12-200 have?
- Which article number has the product "Adeziv sticlă / metal", and which does the 114 g tube of LOS 362 HT have?
- Is the fax still in use?

## Choices

- No photos: `robots.txt` keeps `/images/` and `/media/` closed to robots, so none were opened, linked or copied. The containers in `public/desene` are our own drawings, one for each category.
- Colours: cobalt, with amber only for the line of adhesive under the name and the shelf.
- Texts are the company's. Temperature, colour, pH, dilution, smell and yield were taken out of the text into labelled lines. Packaging is translated into Romanian.
- Large categories are divided into groups by use (our own division, `groups` in `content/catalog`).
- Temperatures are the same in both languages, always the narrower range. `hasTemperature` in `src/i18n.ts` puts the request to confirm them under every product and search result that states one, and above the chart and the cyanoacrylate table.
- LOS 9100 is treated as flammable, with a request for the safety data sheet. Certificates (DVGW, KTW) stand with a request for the valid one.
- A request to phone first for stock, price and technical data stands at the top of every category, and again above the cyanoacrylate table and the temperature chart, which links open directly.

## Notes for the next site

- `content/catalog/<lang>.json` holds the products; `src/app/(ro)/[...slug]` makes one page per category from it.
- `src/components/ProductList.tsx`: products as `<details>` rows with a filter; `#p<id>` opens a row, so search results lead straight to a product.
- `src/components/Search.tsx` loads the catalogue only when the visitor starts to type, puts exact codes first and ignores diacritics and word endings.
- `src/components/TempChart.tsx` draws working temperatures as bars from the same data.
- When a long text is retyped with diacritics, compare it with the source after removing diacritics and spaces: every real difference shows in one short list.
