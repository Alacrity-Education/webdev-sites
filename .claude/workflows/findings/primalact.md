# primalact

Dairy producer in Satu Mare, brands Primalact and La Ferma. Source: https://primalact.ro/, read on 22 December 2026.
Romanian at `/`, English at `/en`, because the original has both.

## Original menu and where each item went

Flat, nine items, the same in the footer; an RO / EN switch above it.

| Original | Here |
| --- | --- |
| Prima pagina | logo, and "Prima pagină" in the footer |
| Despre noi | Despre noi > Despre noi, `/despre-noi` |
| Noutati | Despre noi > Noutăți, `/noutati` |
| Istoric | Despre noi > Istoric, `/despre-noi#istoric` |
| Produse, with a list of 15 products | Produse > Toate produsele and the 15 products in the same order, `/produse/<slug>` |
| Distributie | Distribuție > Distribuție, `/distributie` |
| Clienti | Distribuție > Clienți, `/distributie#clienti` |
| Cariere | `/cariere` |
| Contact | `/contact` |

English has the same structure. Four products (yogurt, sana, kefir, lapte bătut) have an English page here
translated from the Romanian one. The contact form is linked, not copied.

## Open placeholders (from the company)

- Opening hours of the shops, and whether both are open.
- Prices, minimum order, delivery areas.
- Photos of iaurt, sana, chefir and lapte bătut.
- Energy value of the 25% sour cream; the type of milk in the ingredients of the 3.5% milk; the nutrition values of the other products, to check against today's labels.
- Which address is the registered office and which the factory; registration number.
- Whether the factory extension is finished, and today's capacity.
- Jobs open now; today's list of clients.

## Where the pages differ

- Romanian pages: str. Pasteur nr. 73. English pages: str. Șoimoșeni nr. 7/B. The Romanian address is used, the other
  is shown on Contact as the second published address. Noutăți gives a shop at Piața Libertății nr. 6.
- Careers: five areas in Romanian, three jobs in English. The English page shows both.
- No page has a date, so news, jobs, clients and the investment project carry a request to phone first.

## How it is built

- `content/products/*.json`: one file per product, both languages, with every published version. The menu, the shelf on
  the home page, `/produse` and the product pages all read them.
- Pages of the two languages are paired by `key`; the language switch uses that.
- Photos are linked from `https://primalact.ro/en/imagini/`. They fade into `#fdf9f0`, so the page background has
  exactly that colour and the photos need no frame. Their size is about 1000 x 250 or 600 x 456: the page is 70rem wide so
  they are hardly enlarged.
- Changed copies in `public/images/`: the logo, traced from the site's header; the engraved pasture from its footer,
  with a transparent background; the share image.

## For the next site

- Rosario, like Alegreya Sans, has only old-style figures and no `lnum` in the Google file. Ysabeau Office has lining
  figures, ș and ț.
- A photo that bleeds past the text column must not bleed further than the page margin: 3rem overflowed at 1024 px.
- Look at the footer between 960 and 1200 px: with 16 products in one group its columns became one word wide.
