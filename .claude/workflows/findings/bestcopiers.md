# bestcopiers (Best Copiers, Medgidia)

Source: https://bestcopiers.ro/, read on 23 December 2026. One page with sections, in Romanian. Five pages here.

## Original menu (flat, no groups) and where it went

| Original | Here |
| --- | --- |
| home | `/` |
| despre noi (company, partners) | `/despre-noi` |
| servicii (eight services) | `/servicii`, same order |
| solutii (four product groups, sales, rental) | `/solutii`; rental is `/solutii#inchiriere` |
| Contact (address, phones, message form), Facebook button | `/contact`, with a link to the Facebook page; the form became an e-mail with name, phone and message to fill in |

## Choices

- Code skeleton from `site/agrimex`; menu from `parts/`. Own blocks: `Cards`, `Partners`; own drawing: `Copier`.
- First screen: a copier drawn in SVG and CSS. The title is on the sheet that comes out of it. The movement stops with `prefers-reduced-motion`.
- Colours are those of the logo. The logo was redrawn as SVG: the mark by hand, the letters traced with `potrace`.
- Pictures are linked from the company's site and never shown larger than published (146 and 190 px wide).
- Home starts from the visitor's need (broken, empty cartridge, new machine, short use), then products, then the address.
- The mobile numbers are shown without the network names.
- The map link opens the point marked on the company's own map.

## Open placeholders

- Opening hours (`/contact`).
- Models, prices and rental rates (`/solutii`).

## For the next site

- Tracing a small mark leaves wavy edges at large sizes. A few curves drawn by hand over an enlarged copy are cleaner and take under 1 KB; compare with ImageMagick `-compose difference`.
- A share image can be a 1200 x 630 screenshot of the first screen with the bar and buttons hidden.
- Compare the page width with the screen width in a script: a header 6 px too wide is hard to see in a screenshot.

## Questions for the company

- What are the opening hours?
- Is https://www.facebook.com/bestcopiers the page to link?
- Which partnerships and dealerships are current?
- Are rental, buy back and cartridge refills offered today, for which models and at what prices?
- Which area does service at the client's premises cover?
- Is there a photo of the shop or workshop that can be used?
