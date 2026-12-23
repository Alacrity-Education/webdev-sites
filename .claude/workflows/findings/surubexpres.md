# surubexpres

Source: https://surub-expres.ro/ (read on 23 December 2026). Site in Romanian, 5 pages.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| ACASA | Acasă `/`: partners, the three product groups of the banner, about, contact |
| PREZENTARE | Prezentare `/prezentare` |
| SERVICII, PROIECTE | One menu item to a section, `/prezentare#servicii-si-proiecte`; the company will supply the content |
| CONTACT (with a message form) | Contact `/contact`; the form is replaced by a message with the same fields (the sender's address comes from the e-mail program) that opens in the visitor's e-mail program |
| "CERTIFICARI" on the home page | Section "Certificare" on `/prezentare`, with both dates |
| "MAGAZIN ONLINE" box | Placeholder on `/produse`: the address is to be confirmed |

Produse `/produse` is new: the three groups of the banner and the partners, until a catalogue is supplied.
The original menu has no groups, so there are no dropdowns.

## Content choices

- The three groups (Elemente de asamblare, Discuri, Scule) are the labels of the original banner.
- Five partners are shown: Bossard, PreciTool, Granit Abrasive and Elektrozubehör with their logos, Unior in plain type.
- Partners are listed on their own, not under a product group.
- The address comes from the certificate of 20.10.2014 and is shown with that year and a request to phone first.
- Photos: three crops of the company's own banner and tool picture, with the grey background removed. The logo strip is linked and shown in parts.
- The logo is redrawn as SVG strokes. The screw on the home page is our own drawing after the one in the logo.

## Placeholders

- Services and projects.
- Catalogue, sizes, prices, delivery, address of the online shop.
- Current list of partners.
- Certificate in force (number, validity).
- CUI, trade register number, confirmation of the registered office, opening hours.

## For the next site

- Slanted lettering made of even strokes: draw it upright as stroked paths and slant it with `matrix(1 0 -.25 1 0 0)`. Quicker and cleaner than tracing a 188 px logo.
- A photo on a grey gradient: divide it by one empty column of the same picture (`magick a.jpg column.png -compose Divide_Src -composite`), then use `mix-blend-mode: multiply`. It then sits on any light background.
- A strip of logos in one file: a box with `overflow: hidden` and the picture placed in per cent shows one logo, scales on phones and needs no copy. If the strip does not load, `BrandLogo.tsx` shows the names in plain type; test with `PHOTOS=off`.
- The bottom margin of the last child leaves the coloured band around it: use padding on the band.

## Questions for the company

- Is Sacoșu Turcesc nr. 68 the registered office?
- Which partners should the list show, and which products come from each?
- What should the page say about services and projects?
- Which certificate is in force: number, validity?
- What is the address of the online shop?
