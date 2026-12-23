# starcomtrading

Redesign prototype for STAR COM TRADING SRL (Star Com Trading), building materials, Poarta Albă, Constanța county.
Source: https://starcomtrading.ro/ (Romanian, read on 23 December 2026).

## Original menu and where each item went

The original menu is flat, so this one is flat too; the category list beside the products is kept on every category page.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Produse, with the category list | `/produse` (search and 15 categories), `/produse/<category>` |
| Blog | `/blog`: 33 of the 55 articles, those closest to the shop's products, by topic; the button at the end leads to the whole blog |
| Contact | `/contact` |
| Cere ofertă | `/cere-oferta`, the one highlighted button; the company's own form is linked for lists in a file |
| Contul meu | External link in the footer |
| Facebook, Instagram, WhatsApp | Contact page and footer |
| Politica de cookies, newsletter | Left out: this site sets no cookies and has no server |

## Questions for the company

- Which hours apply on legal holidays? The site shows the published week and asks visitors to phone first.
- Delivery area, cost and minimum order?
- Payment methods, tax code and trade register number for the contact page?
- Is 0752 111 335 the right WhatsApp number, and contact@starcomtrading.ro the right address for offers?
- How heavy is the bag of "Șapă de ciment C16"? The site leaves the weight out.
- Photos of the shop, the yard and the delivery vehicles?
- Which products should be added for the groups listed under "Mai căutați ceva?" (OSB, mineral wool, membranes, tiles, power tools)?

## Sources and choices

- Products: the 188 items in the 15 shop categories, joined into 145 where only the size differs. Names are written out in full from the shop's abbreviations. A few items stand in the group that fits their name (pliers under "Clești", rake and hoe under "Unelte de grădină").
- No prices and no stock status: both are confirmed by phone.
- Address, phone, e-mail, hours and map pin: contact page. Company history: "Despre noi" page. The turnover of 2008 stands only in the timeline, with its year.
- "Mărci din magazin" and "Parteneri" show the six logos of the company's own pages.
- Months beside the articles come from the blog list.
- All pictures are resized copies in `public/` (`foto`, `marci`, `produse`), converted to WebP.
- Colours from the logo: charcoal, and its orange darkened to #cb3d1a so that it carries white text. The slope of the logo's roof cuts the first panel and the dark area.

## Notes for the next site

- Code to reuse: `src/utilities/offerList.ts`, `src/components/ProductCard.tsx`, `src/components/OfferBar.tsx` and `src/blocks/RequestList.tsx`: visitors add products to a list, write sizes and quantities, and send the list from their own WhatsApp or e-mail. Nothing is stored on a server.
- `content/globals/catalog.json` holds the whole catalogue; `/produse/<id>` needs a page file with the `products` block.
- `src/blocks/SearchBox.tsx` searches without diacritics.
- Joining items that differ only by size made the catalogue a quarter shorter and easier to read.
- Product pictures of 240 px in WebP take about 5 KB each, so 134 of them add 0.6 MB.
- With five short items the menu bar fits from 1024 px.
- Check the port before testing: `serve.mjs` stopped quietly because another site was using it, and the first screenshots were of that site.
