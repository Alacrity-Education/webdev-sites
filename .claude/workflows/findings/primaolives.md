# primaolives: Prima Olives (Regele Măslinei), olives, preserves and halva (Afumați, Ilfov)

Source: https://primaolives.ro/, read on 23 December 2026. `robots.txt` answers 404.
The footer has a copyright line; no ban on reuse was found.

## Original menu and where each item went

The menu is flat, so it stays flat, with the same order and labels. A Romanian and a British flag switch the language.

| Original (RO / EN) | Here |
| --- | --- |
| Despre Noi / About Us (also the original home page) | `/despre-noi`, `/en/about-us`; the logo leads to a new home page |
| Masline / Olives | `/masline`, `/en/olives`: 17 products in three groups, and the calibre tables |
| Conserve / Preserved Products | `/conserve`, `/en/preserved-products`: 16 products in four groups |
| Halva / Halva | `/halva`, `/en/halva`: 2 products |
| Catalog Online / Online Catalog | `/catalog-online`, `/en/online-catalog`: every product as one list that can be printed |
| Contact / Contact | `/contact`, `/en/contact` |
| Strip of product thumbnails under every page | the product pages |

About Us and Contact use the English text of the source. The other English pages are translated here from the Romanian products.

## How it is built

- `content/globals/products.json` holds the range in both languages. The product pages, the calibre tables, the catalogue and the counts on the home page are all drawn from it.
- Product pictures are linked. Each file is a card with a caption and a frame drawn in, on a transparent background. `crop` in the media file (left, top, width, height in pixels) shows only the pack, so no changed copy is needed (`Pack` in `src/components/Picture.tsx`).
- Changed copies in `public/images/`: the two halva packs (caption removed), the rows of packs (`gama-prima`, `gama-prima-mic`, `conserve`), the logo (trimmed), and two crops from the firm's catalogue file: `masline-ulei` (cover) and `borcane` (back page).
- Colours: red from the logo, olive and sand from the firm's own pages. Font: Sofia Sans, with its semi-condensed cut for headings. The motif is the olive mark, dark or green, beside each olive product, as in the firm's catalogue.

## Choices about facts

- The range is called "our 2013 catalogue", with a request to call for what is available.
- The pages say "we sell", as in the firm's own text, never "we make": pack labels name a producer.
- Own-brand partners, shop chains and customers abroad stand in both languages, dated 2013.
- "Import Grecia" is shown for the 12 kg Kalamata tin, where the firm prints it.
- Names are written Giants and Jalapeño, with Romanian letters.
- Phone numbers and address are those of the contact page. The photo of the trucks is not used, because lettering in a photo cannot be updated.
- Halva: 3 kg blocks and 200 g packs; the 200 g is read from the label in the pictures.
- One jar of dried tomatoes in oil is listed, as on the product page.

## Open placeholders

- Opening hours of the warehouse and the stand
- Minimum order, delivery, payment
- Tax number and trade register number
- Net quantity of dried tomatoes in oil and mixed pickles
- Prices and the current range
- The shops and own-brand partners of today
- A large photograph of the firm, its warehouse or its stand

## Questions for the firm

- Which products are in the range now, and are the 200 g halva packs available?
- Which shops and own-brand partners may the page name?
- Which phone numbers and address should customers use?
- Who makes the products, and in which country?
- How many kinds of dried tomatoes in oil are there?

## For the next site

- Cut-out PNGs of single packs can be set side by side on one line, with heights in the packs' real proportions: a good first picture without a large photograph.
- A pack photographed at an angle has two base lines. A table top drawn behind the packs, starting higher than their feet, keeps it from floating.
