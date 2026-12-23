# primaolives: Prima Olives (Regele Măslinei), olives, preserves and halva (Afumați, Ilfov)

Source: https://primaolives.ro/, read on 23 December 2026. No `robots.txt` (404), no terms page, no notice of a move.
The footer reads "Sc prima olives srl © Copyright 2013"; it does not mention reuse.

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

The original has English text on About Us and Contact only. The other English pages are translated here from the Romanian products.

## How it is built

- `content/globals/products.json` holds the range in both languages. The product pages, the calibre tables, the catalogue and the counts on the home page are all drawn from it.
- Product pictures are linked. Each file is a card with a caption and a frame drawn in, on a transparent background. `crop` in the media file (left, top, width, height in pixels) shows only the pack, so no changed copy is needed (`Pack` in `src/components/Picture.tsx`).
- Changed copies in `public/images/`: the two halva packs (caption removed), the rows of packs (`gama-prima`, `gama-prima-mic`, `conserve`), the logo (trimmed), and two crops from the firm's catalogue file: `masline-ulei` (cover) and `borcane` (back page).
- Colours: red from the logo, olive and sand from the firm's own pages. Font: Sofia Sans, with its semi-condensed cut for headings. The motif is the olive mark, dark or green, beside each olive product, as in the firm's catalogue.

## Choices about facts

- The site's files date from March and May 2013, so the pages call the range "our 2013 catalogue" and ask visitors to call for what is available.
- The Romanian text says the main activity is selling food products. Pack labels name a producer in Turkey for some products. The pages therefore say "we sell", never "we make".
- The own-brand partners and the Romanian shop chains appear only in the English text; both languages show them here, dated 2013. The customers abroad (AldiGross, Italy, Spain) come from the same pages and carry the same date.
- "Import Grecia" is shown only for the 12 kg Kalamata tin, where the firm prints it.
- Catalogue spellings corrected: "Giantts" to Giants, "Jalapena" to Jalapeño, and Romanian letters added.
- The photo of the firm's trucks is not used: the lettering shows phone numbers and an address form that differ from the contact page. The label of the 5 kg barrel also shows a second phone number. The contact page wins.
- The catalogue file shows two jars of dried tomatoes in oil, the product page one. One is listed.

## Open placeholders

- Opening hours of the warehouse and the stand
- Minimum order, delivery, payment
- Tax number and trade register number
- Net quantity of dried tomatoes in oil and mixed pickles
- Prices (none are published), and the current range
- The shops and own-brand partners of today
- A large, current photograph of the firm, its warehouse or its stand

## For the next site

- Cut-out PNGs of single packs can be set side by side on one line, with heights in the packs' real proportions. That makes a good first picture for a firm that has no large photographs.
- A pack photographed at an angle has two base lines. A table top drawn behind the packs, starting higher than their feet, keeps it from floating.
