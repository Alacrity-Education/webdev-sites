# deltafish (DELTA FISH SRL, Tulcea, județul Tulcea)

Source: https://www.deltafish.ro/, read on 23 December 2026. `robots.txt` allows the pages used. No terms page.

## Original menu and where each item went

The original menu is flat, with six items. It is kept in the same order.

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Despre noi | `/despre-delta-fish`, with the two letters about the national ranking |
| PUIET DE PESTE DE VANZARE | `/puiet-de-peste-de-vanzare` |
| Despre proiect | `/despre-proiect`: history, ponds, modernisation project, project team, gallery (21 photos) |
| Contact | `/contact`; the form is linked |
| Anunturi (six notices) | `/anunturi`, all six with their full text |

## Decisions

- The latest price list is from autumn 2018. Its period is in the heading, with a request to phone first, on the home page too.
- 0723 543 612 is the main number. 0240 532 158 is published both as fax and as phone, so it is labelled "Telefon și fax". 0730 081 471 comes from the 2018 offer and the e-mail address from a 2013 notice; both carry their year.
- The registered office is in Tulcea and the nursery in Enisala. They are always shown as two addresses.
- No species names in photo captions.
- Copies in `public/images/`: five photos of about 2 MB in two smaller sizes, 13 scanned photos at 720 px for the page (the enlarged view opens the original), the share image. The rest is linked.
- The logo is redrawn as SVG from its published copy; the carp is the original picture. A second version has white letters for the footer.
- Colours: the teal and green of the logo. The slope and stripe of its triangle appear once, beside the first photo.

## Questions for the firm

- Which species and ages are for sale now, at what price and from what quantity? Is polyculture of vara a III-a 6 lei/kg?
- Is fish delivered, or only collected from the nursery?
- What are the working hours, and how does one reach the nursery? What is its exact point on the map?
- Which phone numbers and e-mail address should customers use now?
- Which authorisations are in force, and until when?
- Who should be named for the project and for sales?

## For the next site

- A logo with a small picture in it: trace the letters with `potrace`, draw the plain shapes as paths, and embed only the picture. The slope of a shape can then be reused in the first screen with `clip-path`.
- React keys end up in the page data: a key made from content text puts Markdown such as `](` into the built HTML. Use the index.
- Six menu items and a phone button fit from 1280 px with a 12rem logo and no gap between items.
