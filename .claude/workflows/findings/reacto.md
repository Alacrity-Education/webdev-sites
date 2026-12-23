# Reacto (site/reacto)

Maker of protective clothing and supplier of protective equipment, chairs and stationery in Odorheiu Secuiesc, Harghita.
Official site: https://reacto.ro/, in Romanian and Hungarian.

## Original menu and where each item went

| Original (RO / HU) | Here |
| --- | --- |
| Română / Magyar | Link at the top right of every page, to the same page in the other language |
| Haine de protectie / Munkaruha | `/haine-de-protectie`, `/hu/munkaruha`, and one page per garment (8) |
| Echipamente de protectie / Munkavédelem, with a category filter | Dropdown with the seven categories, `/echipamente-de-protectie/...`, `/hu/munkavedelem/...`, and one page per product (113) |
| Scaune / Székek | Dropdown with three sections of `/scaune`, `/hu/szekek`, and one page per chair (32) |
| Papetarie si birotica / Irodaszerek | `/papetarie-si-birotica`, `/hu/irodaszerek`, with a section for school supplies and toys |
| Promotii / Akciós termékek | `/promotii`, `/hu/akcios-termekek` |
| Despre noi / Rólunk | `/despre-noi`, `/hu/rolunk` |
| Contact / Kapcsolat, with a message form | `/contact`, `/hu/kapcsolat`; the form became an e-mail with the questions already written |
| Footer: Home, department links, address, phones | Footer: the menu groups, address, phone, e-mail, hours |

## Questions for the company

- Which phone numbers and e-mail addresses apply, for Romanian and for Hungarian customers?
- What are the prices, minimum order, delivery times and delivery costs?
- Which products are sold, and which one is on promotion?
- Which warranty applies to chairs 1080 MEK and 1080 MEK LX?
- What is the share of cotton in the 230 g/m² fabric?
- What are the measures of chairs Taurus NL and Taurus CL, and can you send your own photos of them?
- Which sizes are made for 46292, 5847 and 5851?
- Is chair Stilo T upholstered in fabric, leather or both?
- Is mask 8913 sold as FFP1 only, or also as FFP2?
- Is the shop in Rákoczi street open, and with what hours?
- Are declarations of conformity available for the equipment, and under which standards?
- What are the holiday hours?

## Choices

- `content/catalogs/products.json` holds all 153 products in both languages: shared code, category, norms and measures, and the descriptions of each language version. Pages for categories and products are drawn from it by `src/components/RenderAddress.tsx`.
- Each language shows the office contact that the company publishes for that language.
- Prices are left out; every product has a request for an offer by e-mail or phone.
- Where a measure is open, the page says "La cerere" or leaves the row out. Sizes are the ones published for each language.
- The filters inside a category (type of shoe, type of glove) come from the product descriptions.
- Six products without a category stand in the one that fits: 5700 with shoes, 4677 with clothing, 2235, 2266, 2288 and 2294 with gloves. The beard cover 4720 is with the caps.
- Two chairs (Taurus NL and Taurus CL) have no photo.
- Logo redrawn from the published file; the grey letters are darker. The brush line under the logo is the only motif. `public/reacto-atelier.jpg` (share picture) is a crop of the workshop photo with the logo.
- All other photos are linked.
- `norms` in `products.json` is printed in both languages, so it holds only the norm numbers, written as in the company's catalogue; remarks belong in the `specs` of each language. Pages with earlier editions carry the year of the catalogue.
- Partners are named "after the company's website". The official address in the footer is plain text.

## For the next site

- Two languages with one address table: the page is found first, then header, footer and language link are drawn around it (`Shell.tsx`), so the link leads to the same page without sending a table to the browser.
- With 160 linked photos, fetch the photos once in the background with `politeFetch` and put them in the cache of the test tools: 160 photos took half an hour, and all later tests need no request.
- Print the photos on a contact sheet before linking them.
- Potrace on a small two-colour logo: split it by saturation, enlarge 12 times, trace each colour.
