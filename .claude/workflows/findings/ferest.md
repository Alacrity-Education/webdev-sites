# ferest

Source: https://ferest.ro/, read on 23 December 2026. Romanian only.

## Menu

The original menu is flat, with three items. All are kept, in the same order.

| Original item | Here |
| --- | --- |
| Prezentare (same text as the original home page) | `/prezentare`; short version on `/` |
| Transport Național și Internațional | `/transport-national-si-international`; loads and trucks also on `/` |
| Contact | `/contact`; the contact form is a link to the form on ferest.ro |
| Side column: Grupul Ferest Logistic | `/prezentare`, link to ferest-logistics.ro |
| Side column: Localizare sediu | `/contact`, link to the building "Trade Center" in OpenStreetMap |

## Decisions

- First screen: map of Europe (Natural Earth, public domain) in the logo's dark red `#8d0009`. The line Cervignano del Friuli–Oradea is drawn like the white curve of the logo. Both places are named on the transport page.
- The logo is redrawn as SVG: the mark by hand over the enlarged original, the letters with `potrace`.
- Photos are linked from ferest.ro. The truck photo is a wide banner; CSS shows only its left part (`object-position`), so no copy is needed.
- Daily departures carry a request to phone first, on both pages where they appear.
- Rail has its own section on the home page, only as the company describes it: knowledge of the rail freight market, relations with transport and shunting suppliers. Wagons and rail services on ferest-logistics.ro belong to another company and are not used here.

## Placeholder on the site

- Opening hours of the office (`/contact`).

## Questions for the owner

- What are the opening hours of the office?
- Which phone number should freight enquiries use, and are the numbers at the Trade Center office current?
- In which locality is the registered office, Str. Petei nr. 2?
- Are the daily departures and the warehouse in Cervignano del Friuli current?
- Which vehicle types are offered today?
- Which rail services does the company offer itself?
- Which companies are in the group today?
- Is there a vector logo and a large photo of the trucks?

## For the next site

- A map in a file under `public/`, placed in a box sized in `vw`, needs only two CSS variables to show another part on phones. Place names are HTML on top of it, so they keep their size.
- For a simple geometric mark, draw the shapes by hand and compare with the enlarged original (`magick a.png b.png -compose difference -composite`). `potrace` leaves waves on long edges of a small GIF.
