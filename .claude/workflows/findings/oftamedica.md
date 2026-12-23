# oftamedica

Source: https://www.oftamedica.ro/. Romanian only. One page with 18 picture tiles over
the whole price list (December 2026, dated 11 December), and one page for each of 389 products.

## Original navigation and where each item went

The tiles lead to sections of the page. They keep their order and labels here,
gathered in four dropdowns. The same groups, with the tiles' own pictures, are on the home page and on `/produse`.

| Original tile or section | Here |
| --- | --- |
| Inele de tensiune capsulară | `/produse/implanturi` |
| OVD-uri; Coloranți capsulari | `/produse/solutii#ovd`, `#coloranti` |
| Trepane corneene; Trocare | `/produse/trepane`, `/produse/trocare` |
| Cuțite Safety Knife; Cuțite oftalmologice | `/produse/cutite#safety-knife`, `/produse/cutite` |
| Suturi non-absorbabile; Suturi absorbabile | `/produse/suturi-neabsorbabile`, `/produse/suturi-absorbabile` |
| Câmpuri chirurgicale; Consumabile diverse | `/produse/campuri`, `/produse/consumabile` |
| Materiale absorbante (section without a tile) | `/produse/absorbante` |
| Tăvi de sterilizare; Pense; Foarfece | `/produse/sterilizare`, `/produse/pense`, `/produse/foarfece` |
| Manipulatoare; Blefarostate | `/produse/manipulatoare`, `/produse/blefarostate` |
| INSTRUMENTAR STERIL; Canule | `/produse/instrumentar-steril`, `/produse/canule` |
| Teste diagnostice | `/produse/teste` |
| Stocuri limitate, lichidări de lot, oferte speciale (section without a tile) | `/produse/oferte` |
| Product pages | `/produse/<category>/<model>`, each with a link to its original |
| Order, payment, delivery and billing block of the product pages | `/comenzi`, `/contact` |
| Manufacturers' sites and PDF catalogues | `/cataloage` |

## Content choices

- `content/catalog/*.json` holds the price list. Descriptions come from the product pages; diacritics, units and
  decimal commas were set by script, and every figure was compared with the source by script.
- Prices are shown with two decimals. Prices and stock carry the date of the list, with a request to confirm them.
- Some products carry "Confirmați la telefon ..." for a dimension or the number of pieces in a pack.
- A model that is also in the clearance list at its own price has two pages that link to each other.
- `content/globals/list.json` holds the date of the list and the holiday closure (19 December 2026 to 10 January 2027).
  The notice on every page and "open now" on the contact block follow it.
- Suture pages, the clearance page and the offers on the home page ask visitors to confirm the use-by date of the lot before ordering (`asksLot` in `src/utilities/format.ts`).
- Products without stock offer a question by e-mail (`orderMail`) instead of an order.
- The billing data ask visitors to request the Treasury account by phone or e-mail.
- Pictures are linked. The tiles carry a frame and a caption, so only a part of each is shown, by CSS (`crop` in `content/media`).
- Motif: a suture thread with its needle, along the curve of the company's header, with the product groups in the same order.

## Left out

- Manufacturers' videos: they are on the original product pages.

## Questions for the firm

- Which pack sizes and dimensions apply to the products marked "Confirmați la telefon"?
- Which device approvals or certificates should be shown, with number and validity?
- Which Treasury account should public institutions use?
- What are the return and warranty conditions?
- May customers visit the workplace, and by appointment only?
- Should each product page also offer the manufacturer's video?

## For the next site

- `SiteMenu.tsx`: when a group links to `/produse`, every page under it marks that group as current. Here only the
  longest matching address counts (`closest`).
- A caption or frame baked into a picture can be hidden without a copy: a box with `overflow: hidden` and the image
  placed in percent (`src/components/Picture.tsx`).
- `inlineCss` writes the styles twice into every page. With 415 pages, turning it off cut the output from 102 to 40 MB.
- Use `prefetch={false}` for links in long product lists.
- A picture that fails may have a fallback in the page's `onerror` attribute.
