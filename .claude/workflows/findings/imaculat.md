# imaculat (Imaculat Lukoserv, Timișoara)

Redesign prototype. Official site: https://imaculat.ro/.
Two languages, as on the official site: Romanian at `/`, English at `/en`. Page skeleton borrowed from `site/nelsonprod`.

## Original menu and where each item went

| Original (RO / EN) | Here |
| --- | --- |
| HOME | `/`, `/en` |
| PRODUSE / PRODUCTS, a group of six lists | Dropdown "Produse"; one page, `/produse`, `/en/products` |
| ALIMENTE DE BAZA / BASIC ALIMENTS (11 products) | `/produse#alimente-de-baza`, `/en/products#basic-foods` |
| SNACKS (3) | `/produse#snacks`, `/en/products#snacks` |
| CONDIMENTE / CONDIMENTS (27) | `/produse#condimente`, `/en/products#condiments` |
| PASTE FAINOASE / PASTES (7) | `/produse#paste-fainoase`, `/en/products#pasta` |
| PATISERIE / PASTRY (19) | `/produse#patiserie`, `/en/products#pastry` |
| CEAIURI / TEAS (6) | `/produse#ceaiuri`, `/en/products#teas` |
| SERVICII / SERVICES, text and four pictures | `/servicii`, `/en/services`, all four pictures |
| CONTACT | `/contact`, `/en/contact`; phones and e-mail instead of the form |

Not carried over: the sound button, the web designer's credit and the second, close-up picture of each label.

## Sources

- Names, pack sizes and pictures of the 73 products: the official product list. All are in `content/globals/products.json`, once for both languages.
- 1 g, 2 g and 5 g for the sachets: the title of the official main page. The page asks visitors to confirm them by phone.
- Pictures in `public/images/`: extracted from the official pages, trimmed and converted to WebP. They have no address of their own that a page could link to. The logo is traced.

## Open placeholders

- Services: price, minimum order, delivery time, file format for the logo.
- Contact: opening hours, postcode, tax number.

## Decisions

- The names printed on the sachets are examples. They are not listed as clients anywhere; "Siglele aparțin firmelor respective" stands beside every picture that shows them, and the share picture is our own drawing with blank sachets.
- The brands on the packs are not explained on the pages.
- The product range carries the year 2007 and a request to confirm size and price by phone.
- Colours: the lime of the logo for the first screen, the orange ground of the company's drawings for the footer.

## Questions for the company

- Which phone numbers, e-mail address and products should be shown?
- Which sachet weights are available for sugar, salt, pepper and coffee?
- Should ketchup in personalised sachets be shown?
- What type is the pastry flour?
- Which brands should be named beside the products?
- What do the stirrers, toothpicks and cutlery sets look like, and what are they made of?
- Which photos of the sachets, packs and teas may be shown?
- Which companies agree to be shown as examples of printed sachets?

## For the next site

- Two languages in one static export: one root layout per language and `src/app/global-not-found.tsx`. Each page file names its `twin`, and the language switch reads that.
- Cut-out pictures (transparent background) stand well on a flat brand colour, with the lower edge cropped by the next section.
