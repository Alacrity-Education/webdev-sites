# surubexpres

Source: https://surub-expres.ro/ (read on 23 December 2026). Very small site in Romanian, 5 pages.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| ACASA | Acasă `/`: partners, the three product groups of the banner, about, contact |
| PREZENTARE | Prezentare `/prezentare` |
| SERVICII, PROIECTE | One menu item to a section, `/prezentare#servicii-si-proiecte`: the company has not published their content yet |
| CONTACT (with a message form) | Contact `/contact`; the form is replaced by a message with the same fields (the sender's address comes from the e-mail program) that opens in the visitor's e-mail program |
| "CERTIFICARI" on the home page | Section "Certificare" on `/prezentare`, with both dates |
| "MAGAZIN ONLINE" box | Placeholder on `/produse`: the address is to be confirmed |

Produse `/produse` is new: the three groups of the banner and the partners, until a catalogue is supplied.
The original menu has no groups, so there are no dropdowns.

## Content choices

- The three groups (Elemente de asamblare, Discuri, Scule) are the labels of the original banner.
- The text names Bossard, PreciTool, Unior and Granit Abrasive; the row of logos has Elektrozubehör and no Unior. All five are shown, Unior in plain type, and `/produse` says which stand where.
- No partner is tied to a product group: the site does not say who makes what.
- The registered office is only in the certificate issued on 20.10.2014. It is shown with that source everywhere.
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

- Is Sacoșu Turcesc nr. 68 (from the certificate of 20 October 2014) still the registered office?
- Which partners are current? The text names four; Elektrozubehör appears with its logo only.
