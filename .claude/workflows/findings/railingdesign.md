# railingdesign

Prototype for Railing Design SRL, distributor of Q-railing glass and stainless balustrade systems, București.
Source: https://www.railingdesign.ro/ (Romanian).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| produse | "Produse" dropdown. The original keeps this tree in a side column; here it is in the menu, in the same order |
| – Sisteme balustrada sticla (4 categories) | `/produse/balustrade-sticla`, one section per category |
| – Sisteme balustrade cu montanti (8) | `/produse/balustrade-montanti` |
| – Prinderi sticla (5) | `/produse/prinderi-sticla` |
| – Accesorii montaj | `/produse/accesorii-montaj` |
| – Servicii | `/servicii` |
| cataloage | `/cataloage`, PDFs linked with their size |
| galerie | `/galerie`, 9 albums with 6 photos each and a link to the full album; dropdown |
| portofoliu | `/portofoliu`, same 6 groups; dropdown. The 11 works in Romania have their own pages, the 22 abroad open the official page |
| despre noi | `/despre-noi` |
| noutati | `/noutati`, all 22 articles by date, linked. Two are summarised here: services and materials |
| contact | `/contact`, the button of the bar |
| search box | search on `/produse`: name, MOD, code, material |
| contact form, newsletter | not copied; the form is linked |

## Questions for the company

- What are the phone number, opening hours, tax code and contact persons?
- What are the prices, delivery times and costs, warranty, and the price and area of the services?
- Product 6915: is it fixed to the floor or to the side? Product 0561: which height? Products 51/52, 4752 and 0754: which glass thickness? These cards ask customers to confirm before ordering.
- Which catalogue edition should be offered? The site names the 2018/2019 one as on its cover.
- Works abroad: what part did the company have in them? `/portofoliu` presents them as examples of Q-railing systems.
- Which social pages should be linked?

## Choices

- "Partener exclusiv" is quoted as the company's own words, only on `/despre-noi`.

## Notes

- Products are one file each in `content/products/`; the `products` block shows a category, the `finder` block searches them all.
- Next's router does not update `:target` when a link leads to a `#section`. Links with `#` are plain `<a>` here, so the chosen product is marked.
- "Cereți ofertă" opens an e-mail with the product name and code, because the company takes requests by e-mail. Text in `src/utilities/offer.ts`.
- Smaller copies of the photos: `/files/reference/348x348/`, `/files/galery/640x480/`, `/files/product/348x348/` (really 256 px). Originals are 1000 px wide, so no photo runs across the page.
- The photos carry the company's watermark at the bottom left. Cards and the first picture keep the upper part of the photo.
- The logo is redrawn: "railing" traced from the enlarged picture, the thin letters and the handrail drawn as lines. The handrail frames the home page photo and is used nowhere else.
- A menu group can now have its own page (`href` on the group), drawn as a linked title. A group without children is a linked title too.
- Code started from the `buildeco` branch.
