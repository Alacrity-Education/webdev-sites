# optimoptic

Official website: https://optimoptic.ro/ (read 23 December 2026, Romanian only, a plain copyright line in the footer, no terms page).
Six short pages and a home page of an optician's shop in Cluj-Napoca. No booking and no online shop: customers phone or visit.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi`: facts, lens makers, frame brands |
| Produse (seven articles) | `/produse`, one section per article, plus the lens types from Despre noi (`#lentile`) |
| Servicii (three articles) | `/servicii`: eye test, advice, repairs |
| Laborator de montaj | `/laborator-de-montaj` |
| Promoții (one item) | `/promotii` |
| Contact | `/contact`: phones, address, map link, e-mail. The message form is not repeated; phone and e-mail are given |

The original menu is flat, so this one is too, with the same order and labels. The product search is left out: there are seven products on one page.

## Open placeholders

- Opening hours and tax number (marked on `/contact`). "Telefonați înainte de a veni" stands in for the hours.
- Prices of glasses and lenses, turnaround times, current offers.

## Choices to check

- Address: the footer has "ap. 166", the Contact page has "in curtea blocului". Both are shown.
- Two phones: 0746 075 255 is in every header and footer, 0264 413 703 only on the Contact page. The mobile comes first.
- "Din 2006" instead of "de 15 ani", which depends on when the text was written.
- Company name and number (OPTIM OPTIC SRL, J12/1347/2006) come from the shop sign in the firm's own photo.
- "Peste 3000 de modele", "100 de metri pătrați" and the brand list have no date. The first and the last carry a request to phone.
- The anti-fog cloth (35 lei) dates from the time when masks were mandatory. It is shown with that period and a request to phone.
- The claim about a correct diagnosis in the eye test article is left out.
- "Rapid" for orders is the firm's own word, from the picture on the laboratory page.
- Not checked by a script: the Facebook page and the Google Maps link.

## Photos and logo

- The two pictures of the shop front come from one wide photo, cut into its two halves. The photo on the first screen is cropped to the lenses.
- Six product photos are smaller copies (the originals are 1 to 3 MB). The others are linked.
- Product and service photos are not captioned as the firm's staff, customers or rooms.
- The logo is traced from the largest published copy: `logo.svg` for white, `logo-light.svg` for dark.

## For the next site

- `src/components/Spectacles.tsx` shows a photo through the shapes of the logo: one SVG with a clip path, whose side bars run to the edges of the screen (`overflow: visible` on the SVG, hidden on the section).
- To trace a two-colour logo, make one mask per colour, clean it with `-morphology Open`, then run `potrace` on each.
- Text inside slider pictures can hold facts that the page text lacks. Here the laboratory page said "propriul laborator" only in its picture.
