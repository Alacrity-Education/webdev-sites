# cubicstone

Cubicstone Andezit SRL, Suseni, Harghita. Romanian at `/`, Hungarian at `/hu`. Official site read on 22.12.2026.

## Original menu and where each item went

The menu is flat, so this one is too. Same order and labels in both languages.

| Original (RO / HU) | Here |
| --- | --- |
| Despre noi / Rólunk (the home page) | `/`, `/hu` |
| Dimensiuni / Méretek | `/dimensiuni`, `/hu/meretek` |
| Referințe / Referenciák | `/referinte`, `/hu/referenciak` |
| Prețuri / Árak | `/preturi`, `/hu/arak` |
| Contact / Kapcsolat | `/contact`, `/hu/kapcsolat` (the highlighted button) |
| Harta site / Oldaltérkép (footer) | the footer lists every page |
| HU / RO | same page in the other language |
| EU project press release (image on the home page) | one line with a link in the footer |

## Questions for the firm (contact page)

- Opening hours?
- Delivery terms? The prices include loading only.
- Does the company also lay the stone?
- What is the unit of the prices (also on the price pages)?

## Choices

- Sizes and prices are in one file, `content/globals/products.json`. The home page, the sizes, the price tables and the drawings read it.
- `src/components/Stone.tsx` draws each piece to scale from its published size. Kerbs: width × height × length (the site gives the first two as the cross-section). Cobbles: length × width × height.
- Prices are the 2026 list, with the request to confirm by phone. The number of pieces beside each price is copied as published; above the table the pages say to ask what the price includes.
- The home page opens with the drawing of the ten standard sizes; the street photo comes under it.
- Two recommendations, each in both languages.
- Photos have no captions here; their alt texts describe what is seen.
- Company phone and e-mail come from the contact page. The press release names other contacts, for the project only; they are not used.

## Questions for the firm

- Is each price per piece, per number of pieces shown, per m² or per tonne?
- Where are the works in the photos?

## For the next site

- robots.txt asks for 10 seconds between requests. `crawl.mjs` keeps to it, so checking the linked photos takes several minutes. For screenshots, serve photos from local copies with Playwright's `page.route`.
- The gallery photos have a white edge of 5 px. `.frame img { scale: 1.025 }` hides it.
- In Stone.tsx the scale is a CSS variable (`--cm`), so drawings stay in proportion to each other at every screen width.
