# biofreshbanat (S.C. BIOFRESH BANAT S.R.L., Timișoara, Timiș)

Source: www.biofreshbanat.ro, read on 23 December 2026. `robots.txt` allows the pages used. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Logo (home page) | `/` |
| Despre noi | `/despre-noi` |
| Produse (group) | dropdown "Produse", with "Toate produsele" (`/produse`) first |
| Produse > Răsaduri (4 products) | `/produse#rasaduri` |
| Produse > Legume (11 products) | `/produse#legume` |
| Produse > Procesate/conserve (2 products) | `/produse#procesate-conserve` |
| Cum livrăm | `/cum-livram` |
| Contact (company data, map, form) | `/contact`: phone, e-mail and map link; no form |
| Top bar: phone, e-mail, Facebook | header button, footer, `/contact` |
| Footer: personal data | `/contact`, address for written requests |
| Footer: funding line and logos | above the footer on every page |

## Decisions

- One products page with three sections, because the groups hold 4, 11 and 2 products.
- All products are shown as unavailable for now, as the firm's home page says, with a request to phone.
- Delivery days, the minimum order and free delivery are from November 2018. The date stands in the headings,
  on the home page too.
- Product cards give the unit in which the firm sells each product. Product descriptions are not brought over.
- No photos of products: the firm marks them as informative. All plants and products are our own drawings in
  `public/images/desene.svg`. The first screen repeats the logo's ground line, with plants above and roots below.
- Copies in `public/`: the logo made smaller, the round mark traced as `favicon.svg`, the share image. The funding logos are linked.
- Colours from the logo: green #5e7803, dark red #640008; tomato red only inside the drawings.
- The map link is centred on the point on the firm's contact page and wide enough to show Satchinez.

## Questions for the firm

- Which products are available now, in which months, and at what prices?
- Do the delivery days, localities, minimum order and free delivery of November 2018 still apply? Do they cover seedlings and jars too?
- At what hours is the phone answered? Can products be collected, and from where?
- Do you have your own photos of the garden, the seedlings and the jars?
- Which organic certificate and control body should be shown beside "100% bio"?
- What are the title, code and value of the PNDR project, if they should be shown?
- What are the ingredients of the pickled cucumbers?
- Should an order form or an online shop be part of the new website?

## For the next site

- When a firm has no photos of its own, a set of flat drawings built from three helper shapes (leaf, root, fruit) gives a first
  screen and product cards in one style. One SVG file with symbols and `<use href>` keeps the pages small. Avoid `clipPath` in it.
