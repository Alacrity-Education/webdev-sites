# Brushes & Brooms (site/brushesbrooms)

Brooms, Bihor county. Official site: https://brushesbrooms.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre Noi (with the heading Istoric) | `/despre-noi`, `/despre-noi#istoric` |
| Produse | `/produse`, first link in the Produse dropdown |
| Maturi (left column): Mari, Mici, Industriale, Decorative | Same four in the Produse dropdown: `/produse#mari`, `#mici`, `#industriale`, `#decorative` |
| Catalog | `/catalog`: price list, with a request written as an e-mail |
| Parteneri | Same item in the menu: `/despre-noi#parteneri` |
| Contact | `/contact`, the highlighted button |
| Informatii Tehnice (left column): Lucrul in Spatii restranse, Kitul de Salvare, Kitul de Salvare Avansat | Footer group with links to the three official pages, marked as external |
| Informatii Tehnice: Rezistenta, Informatii | Not carried over; see the last question below |
| Product search | Left out: all 12 products are on one page |
| News | Left out: no current item |

## Open placeholders

- `/contact` and the footer: phone numbers, street and town, fiscal code and trade register number, delivery and minimum order
- `/despre-noi`: founding year, history, where and how the brooms are made, workshop photos, partners
- `/produse`: descriptions, materials and sizes, validity of the prices and VAT

## Questions for the company

- Which phone number and street address should visitors use?
- From which date do the prices apply, per piece, and do they include VAT?
- Which products are on offer now?
- Are "Mătură cu coadă" and "Mătură fără coadă" delivered with a handle?
- Is the name "Mătură Catita" written with other letters (ț, ă)?
- Which descriptions belong to Catita, Export, Mică, Cu coadă, Fără coadă, 1, 2 and 3?
- Does the company also sell brushes?
- Can the company send photos of its workshop and products?
- Should the technical information on work in confined spaces stay on the new site?

## Choices

- `content/products/<id>.json` keeps the ids of the official product pages (`/?detalii=<id>`). Prices and texts as published, with diacritics added.
- Prices and opening hours always stand beside a request to confirm by e-mail.
- `src/components/OrderList.tsx`: quantities become the text of an e-mail (mailto, or copied). Nothing is sent from the site.
- Changed copies in `public/images/`: the woven broom at smaller sizes, and the yard broom cropped to the broom itself. All other photos and the logo are linked.
- Colours from the logo: straw, near-black, red and blue of the stitches. The three rows of thread above the footer come from the brooms in the logo.

## For the next site

- Small product photos (100 to 300 px) look right in a frame of fixed height at their own size. Photos with their own background fill the frame.
- A photo on a plain dark cloth can run across the whole first screen: same colour behind the text, and a CSS mask on the edge of the photo.
