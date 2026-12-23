# quidt

Source: https://quidt.ro/ (read on 23 December 2026). Site in Romanian: 4 items in the top bar, a product
list on the left with 24 categories, and a second left list inside "Curele speciale" with 10 pages.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă (text "Despre noi") | `/`, text under `/#despre-noi` |
| Înregistrare cont | Link to the form on quidt.ro, in the menu and on `/contact` |
| Informații tehnice | `/informatii-tehnice` |
| Contact | `/contact` |
| Curele speciale | Curele speciale (dropdown), `/curele-speciale` |
| Straturi de transport: Cauciuc, FDA - Industria alimentara, Poliuretan, PVC, Alte straturi, Profile trapezoidale | `/curele-speciale/cauciuc`, `fda`, `poliuretan`, `pvc`, `alte-straturi`, `profile-trapezoidale` |
| Racleti, Masini ambalat, Industria de cabluri, Alte tipuri de curele | `/curele-speciale/racleti`, `masini-ambalat`, `industria-de-cabluri`, `alte-tipuri` |
| 24 product categories with their lists | Produse (dropdown), one page each under `/produse/`, one section for each list |

The labels of the 24 categories are kept. They stand under five new headings, made from the descriptions on the
category pages: rubber timing belts, plastic timing belts, ribbed and V-belts, other belts, pulleys with accessories and tools.

## Content choices

- Tables: 683 published lines, 680 here; identical lines are shown once (H 300, T5 270, DS8M 2600).
- Decimal comma everywhere, no separator for thousands. The length in mm is shown when it differs from the length in the list (inch profiles).
- "RMA" and "Obs." hold codes, widths, materials or remarks, depending on the category; each value stands under the heading it belongs to.
- Codes of makers (MBL, DEL, NN, BAN...) are shown as published.
- Names of the 129 special belts: underscores became spaces and Romanian words got diacritics. No properties were added.
- Colours from the logo: black and red. The logo and the icon were redrawn as SVG from the published picture.
- Photos are linked. The only copy is the share picture, made from three photos and the logo.

## Questions for the firm

- What is the postal address, and which opening hours apply?
- Which company details (CUI, registration number) should be shown?
- Do the 24 categories fit well under the five headings of the menu?
- Which sizes are available for Polychain Carbon, 2M and T20?
- What do the maker codes DEL, DEL2, NN, BAN, OPTI and KMX stand for?
- Which materials and uses should be described for the special belts?
- When are the next training sessions, and what are the conditions?

## For the next site

- Open every page of the menu in the raw HTML: a page can have its own second menu. Here it held ten pages.
- Long lists of sizes read better as a grid of buttons than as a table: one tap adds a size to the request, and 60 lengths fit on one screen.
- `Search.tsx`: a length is found only as itself; if it is missing, the closest lengths of the same profile are shown.
- Photos already downloaded for research can fill the cache of the browser tools (`tools/lib.mjs`: file name = sha1 of the address, plus a `.json` with status and content type), so the organisation's site is asked only once.
- A `:hover` rule placed after an `[aria-pressed='true']` rule hides the white text of a pressed button, on phones too. Limit it with `:not([aria-pressed='true'])` and look at a pressed button while the pointer is still on it.
