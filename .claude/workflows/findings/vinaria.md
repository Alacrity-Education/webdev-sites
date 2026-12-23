# vinaria (VINARIA SA, Sibiu)

Source: https://vinaria.ro/, read on 23 December 2026. `robots.txt` has no restriction, and there is no terms page.
Languages: Romanian and English, as on the original.

## Original menu and where each item went

The original menu is flat, with seven items. It is kept flat, in the same order; the partners item becomes a section until there is a list.

| Original (RO / EN) | Here |
| --- | --- |
| home | `/`, `/en`; its three texts are on the home page and under "Istorie și tradiție" on `/despre-noi` |
| despre noi / about us | `/despre-noi`, `/en/about-us` |
| produse / products | `/produse`, `/en/products`, grouped in wines and aperitifs |
| parteneri / partners | section `/despre-noi#parteneri`, `/en/about-us#partners`, linked from the footer; a placeholder for now |
| date financiare / financial data | `/date-financiare`, `/en/financial-data`: summary by year, how to ask for a document, link to the official list |
| AGA din 25.05.2015 | `/aga-25-05-2015`, `/en/aga-25-05-2015`, with both PDFs linked |
| contact | `/contact`, `/en/contact`; the form is linked, not copied |

## Decisions

- Every list of products asks visitors to phone for availability and prices.
- Year of establishment (1991): annual report for 2014, linked on the page AGA din 25.05.2015.
- The English product texts follow the Romanian ones.
- The six product pictures are linked, at 200 x 285 px. They are never shown wider than that.
- Colours: the dark green and light green of the logo; wine red in the drawings and the product type.
- Own drawings, in `public/`: the logo redrawn as SVG, the bottle with a bouquet of plants, nine plants named on the home page, the share image.

## Open placeholders

- Opening hours (contact page).
- List of partners (about page).

## Questions for the firm

- Which products are available today, in which sizes and vintages, and at what prices?
- How can customers order, and is there a shop or a cellar to visit?
- What are the opening hours?
- Which address should customers use?
- Which partners should be named?
- What are the alcohol content, ingredients and allergens of each product?
- Which distinctions, with year and competition, may be shown?
- Which shareholder documents should be on the website?
- Are there larger photos of the bottles, the cellar and the vineyards, and the logo as a vector file?
- Which notice on responsible drinking should the website carry?

## For the next site

- When there is no large photo, one drawing made from what the firm names on its own pages can carry the first screen. A short script with a function for each plant gave the bouquet and the small drawings from the same code.
- Commissioner has a flare axis (`axes: ['FLAR', 'VOLM']` in `next/font`): headings can follow a flared logo while the text stays plain, with one family.
- A tall drawing beside the title: set its height from the row (`grid-template-rows: minmax(0, 1fr)`), not its width, or the lower edge cuts it at some screen heights.
