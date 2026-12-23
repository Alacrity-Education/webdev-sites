# fpeduardo

Redesign prototype for F&P Eduardo SRL, building materials, Piatra Neamț, Neamț county.
Sources: https://fpeduardo.ro/ and the company's second site, https://www.argila-constructii.ro/ (Romanian, read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Produse | Dropdown with `/produse` first, then the 16 categories in the original order |
| Contact | `/contact` |
| Search box | On `/` and `/produse`; it covers categories and all listed products |
| Argila expandata (category button, home article) | `/argila-expandata`, with links to the second site |
| Article on work safety (title and photo) | Section on `/produse/echipament-de-protectie` |
| Column with contact details | Home page, `/contact`, footer |
| "Parteneri si colaboratori" (logos) | `/despre-noi`, as names |
| RO / EN | Romanian only, the language of the content |

Categories with published products have a page. Mozaic, Piatră naturală, Fier beton, and the three
without products (Accesorii gips-carton, Unelte, Vată minerală) are rows with their own address on `/produse`.

## Open placeholders

- Opening hours at both addresses.
- Prices, stock, a dated price list.
- Delivery area and cost, payment methods, tax code.
- ISO 14001: number, holder and validity. Until then the page asks visitors to request the current certificate.
- Photos of the shop, the warehouse and the team.
- Products for the three categories without any.

## Sources and choices

- The first site gives 0233 223 401 (office) and 0758 837 999 (warehouse); the second gives 0749 660 499 and a Gmail address for both. The first pair leads everywhere; the second is on `/contact` and on the expanded clay page, labelled as the line for expanded clay, with the office number beside it. Question: which numbers are current?
- The warehouse has no street number, so its map link opens the village.
- The products are a selection, up to 15 per category or brand. The tables shorten the published descriptions.
- Tools stand under "Echipament de protecție" in the original; the page says so in its introduction.
- Left out until the company confirms them: area per pallet for Elpreco, number of shades for Kober Ideea!, density of MGA X2, and the effects on microbes of one paint.
- The partner "Dictation Philips" is left out. Question: is it a partner for building materials?
- History (2007, 2010, 2012) and the trade register number come from the company text on `/en/about-us.html`.

## Notes for the next site

- A product photo on a white ground becomes part of a coloured first screen with `mix-blend-mode: multiply`; the file stays linked and unchanged.
- The first photo cuts one grain at its right edge. `transform: rotate(90deg)` puts the cut on the lower edge of the coloured area, at every width.
- One table per brand (`src/blocks/Catalog.tsx`) carries 200 products on nine pages. Rows stack on phones, and cells without a value disappear there.
- `src/components/SearchBox.tsx` searches a static list without a server and reads `?q=`, so a plain form on the home page can open it.
- The product descriptions of this platform are in the hover captions of the pictures, not in the visible list.
- The logo is traced from the larger grey copy in the footer; white parts are dark on the white header.
