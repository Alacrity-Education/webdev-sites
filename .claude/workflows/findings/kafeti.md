# kafeti

KAFETI SRL (Mobila Kafeti), Sărmășag, Sălaj: furniture shop with a photo catalogue; orders by phone, WhatsApp or at the shop.
Source: https://www.kafeti.ro/ (read 23 December 2026). robots.txt allows reading; no terms page.
Code structure taken from `site/idealconcept`; the look, home page order, text and pictures are this shop's own.

## Original menu (flat) and where each item went

- Home: `/`
- Despre noi: `/despre-noi`
- Produse: a dropdown here, because the original page and side column group the nine categories
  - the page itself: `/produse`; Noutăți and Promoții (home page of the original): `/noutati-si-promotii`
  - Mic mobilier, Bucătării, Dormitoare, Colțare, Mese și măsuțe, Living și biblioteci, Canapele, Scaune, Camera copilului: `/produse/<name>`
- Livrare: `/livrare`
- Contact: `/contact`
- Depozit legume fructe (a separate site of the firm; its content is still to be supplied): `/despre-noi#legume-fructe`
- Header icons: WhatsApp and Facebook, in the footer and on Contact

## Open placeholders

- Opening hours, tax code and trade register number (Contact, home).
- Delivery time, assembly, payment and warranty; advance and lead time for furniture made to order (Livrare).
- Products, hours and address of the fruit and vegetable warehouse (Despre noi).

## Choices

- The brief mentions an order form; the shop has none. Each photo opens large, with a WhatsApp message that names the model and its page.
- Prices exist only on ten product pages from February 2019. They have their own page with the date in its headings; the home page shows no prices.
- Free delivery: the Livrare page gives no area, the 2019 product pages say within Sălaj county. The site uses Sălaj and asks others to phone.
- The number of employees is undated, so it is left out.
- 225 catalogue photos of 1285 products; each category links to its full list. Grouping inside a category follows the model names.
- Model names are the shop's, with accents, spaces and sizes tidied. Alt texts describe only what is visible. No photo is called the shop's showroom or own work.
- Children's rooms with cartoon characters on the rugs are left out.

## For the next site

- WordPress lists show 250 × 175 px crops. The full photo is often in another folder, so take its address from the product page, not by removing `-250x175`.
- Photo grids of furniture: show the whole photo when its corners are white or it is upright or very wide (`whole` in `content/media`), otherwise fill the frame. Chairs need upright frames (`tall`).
- Sizes such as "140/200 × 90 × 76 cm" joined with unbreakable spaces widened the page at 320 to 375 px. Leave one normal space in long ones, and measure `scrollWidth` on every page at 320 px.
