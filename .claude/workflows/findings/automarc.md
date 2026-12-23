# automarc

Source: https://www.automarc.ro/ (seven pages, Romanian only), read on 23 December 2026. Trade: car workshops.

## Original menu and where each item went

The original menu is a flat bar without groups, so this one is flat too, in the same order.

| Original | Here |
| --- | --- |
| ITP (the original home page) | `/itp`, and a section on the new home page |
| Cerere oferta | `/cerere-oferta`: what to have ready, and a link to the firm's own form |
| Service auto | `/service-auto` |
| Galerie foto | `/galerie-foto` |
| Localizare Magazin | `/cerere-oferta#magazin` |
| Despre noi | `/despre-noi`: phones, e-mail addresses, company data |
| Politică de confidențialitate | Link to the firm's own page, in the footer and beside the form link |

"Telefoane", the highlighted button, goes to `/despre-noi#telefoane`.

## Open placeholders

- Opening hours of the ITP station and the ITP price (marked on `/itp`).

## Choices

- Two addresses, kept apart everywhere: ITP and workshop at Lucian Blaga 17A, parts shop at General Grigore Bălan 32. The home page starts with a map of both.
- The map pins are the points of the firm's own Google Maps links.
- 0753 109 312, 0744 626 750 and 0263 231 757 stand under "Telefoane" on `/despre-noi`, without a department.
- The bank accounts are left out: a customer does not need them.

## Photos

- First picture: a copy of `2014/02/06.01.2014-189.jpg`, cropped to the building, slightly lightened, one number plate blurred.
- The gallery groups the photos by the date they were taken.
- The logo is redrawn as SVG. The three stripes come from the sign on the building.

## For the next site

- Read the QR codes on a firm's pages (`zbarimg file.png`): they can hold phone numbers.
- `overpass-api.de` answered 406 to plain `curl`. `api.openstreetmap.org/api/0.6/map?bbox=...` answered for an area of 3 by 3 km (7 MB), enough for a small map. Place names and pins as HTML over the SVG keep their size on phones.
- A second local build can stop with "next/font/google queries have exactly one entry". Delete `.next` and build again; a clean build passes. A clean build can also stop once with "module-not-found" for the Google font; the same code passes on the next try. The GitHub build of one commit failed at the same step and never went online: look at `gh run list --branch site/<name>` when a commit is not live after 5 minutes, and push again.
- With one large picture (2 by 2 cells) first, a three-column gallery is full with 3 or 6 pictures.

## Questions for the company

- Which department answers 0753 109 312, 0744 626 750 and 0263 231 757?
- Which hours and price apply to the ITP?
- Which hours apply on holidays and at weekends?
- Are there new photos of the workshop and of the shop?
