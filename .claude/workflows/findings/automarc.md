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
- Holiday hours. The hours shown carry no date, so each has a request to phone first.
- Newer photos of the workshop and of the shop.

## Choices

- Two addresses, kept apart everywhere: ITP and workshop at Lucian Blaga 17A, parts shop at General Grigore Bălan 32. The home page starts with a map of both.
- The map pins are the points of the firm's own Google Maps links. In OpenStreetMap they fall 12 m and 10 m from the right streets.
- ITP phone: the number on the ITP page. The workshop page also lists ITP among its works, with its own numbers.
- Two landlines: 0263 235 629 is on the workshop page, 0263 231 757 on "Despre noi" beside the head office, which is the shop's address. It is shown under the shop.
- 0753 109 312 appears only on "Despre noi", between the shop's numbers, and is shown under the shop.
- 0744 626 750 stands only in the firm's own QR code with the shop's phones (picture uploaded in November 2025, on "Despre noi"). It is shown under the shop on `/despre-noi`. The workshop's QR code repeats the three mobile numbers of its page.
- Saturday and Sunday are not mentioned by the firm, so the pages do not say "closed".
- The bank accounts on "Despre noi" are left out: a customer does not need them.
- "Copie după C.I." in the form is kept in the firm's words.
- The oil and parts brands visible in the photos are not presented as partners: no page text names them.

## Photos

- First picture: a copy of `2014/02/06.01.2014-189.jpg`, cropped to the building, slightly lightened, one number plate blurred. The firm shows it on its workshop page without an address, so its description gives none.
- Dates in the gallery: 5 January 2014 (camera data), 30 December 2011 (printed on the pictures) and 3 February 2012 (camera data). The shop's street front is confirmed by another picture of the firm that prints the street name.
- Left out: two shop pictures with a staff member or advertising figures, two near-identical shelves of oil, and two sheets that carry a person's name.
- The logo is redrawn from the 200 px one on the workshop page. The three stripes come from the sign on the building.

## For the next site

- Read the QR codes on a firm's pages (`zbarimg file.png`): here they held a phone number that no page text gives.
- `overpass-api.de` answered 406 to plain `curl`. `api.openstreetmap.org/api/0.6/map?bbox=...` answered for an area of 3 by 3 km (7 MB), enough for a small map. Place names and pins as HTML over the SVG keep their size on phones.
- A second local build can stop with "next/font/google queries have exactly one entry". Delete `.next` and build again; a clean build passes. A clean build can also stop once with "module-not-found" for the Google font; the same code passes on the next try. The GitHub build of one commit failed at the same step and never went online: look at `gh run list --branch site/<name>` when a commit is not live after 5 minutes, and push again.
- With one large picture (2 by 2 cells) first, a three-column gallery is full with 3 or 6 pictures.
