# mgtrans: MG TRANS SRL, Sibiu

Source: https://mgtrans.ro/ (Romanian, English and German), read on 23 December 2026. No other website was used.

## Original menu and where it went

The menu is flat, four items, the same in each language. Order and labels are kept ("Home" is "Acasă" in
Romanian and "Startseite" in German).

| Original | Here |
| --- | --- |
| Home (`index.php`, `index-en.php`, `index-de.php`) | `/`, `/en`, `/de` |
| Despre noi, About us, Über uns | `/despre-noi`, `/en/about-us`, `/de/uber-uns` |
| Servicii, Services, Leistungen: fleet, partial loads, full loads | `/servicii`, `/en/services`, `/de/leistungen` |
| Contact, Contact, Kontakt | `/contact`, `/en/contact`, `/de/kontakt` |
| Flags for the other languages | RO EN DE in the menu and the footer; they lead to the same page in the other language |

## Decisions

- Company texts are in `content/texts.ts`, contact data in `content/company.ts`. The Romanian text is the company's own;
  the English and German follow its own versions, lightly edited.
- No photos: the first screen is a drawing of the road from the logo with the three vehicle types. The drawings are
  schematic; dimensions are not to scale.
- The header shows the logo without its handwritten line, which is too small there. The line is the title of the home page.
- "Ask for a quote" is a phone link and an e-mail link with a prepared list (loading place, destination, pallets, weight,
  date, phone). The list is our wording. There is no form.
- The fax number is shown as text, not as a phone link.

## Open placeholders on the pages

- Services: photos of the vehicles and inside dimensions of the cargo space.
- Contact: hours when the phone is answered; tax code and trade register number.

## Questions for the company

- Which vehicles are in use now, and are the capacities (6–7 pallets and 1,350 kg; 8 pallets and 1,350 kg; 2 pallets and 700 kg) current?
- At what hours do you answer the phone, and which of the two mobile numbers should come first?
- Can you send photos of your own vehicles and a larger file of the logo?
- Is the fax number still in use?
- What does the insurance of the goods cover?
- Which details do you need to prepare an offer?
- Is "Wir halten Ihre Ware in Bewegung" right for the German slogan?

## For the next site

- A three-language site needs only one table of addresses (`src/site/addresses.ts`), one `Document.tsx` and three two-line
  root layouts. Pages take the language as a property.
- Items side by side whose titles can wrap: `subgrid` keeps the figures below them on one line in every language.
- CSS `offset-path` works on groups inside an SVG, in the units of the drawing. Vehicles drive in once and stop; with reduced
  motion they are already in place.
- Dashes that must continue across grid columns: give the background a width that divides the column, for example `calc(100% / 9)`.
