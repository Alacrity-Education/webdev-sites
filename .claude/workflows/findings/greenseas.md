# greenseas (Green Seas LTD, Constanța)

Source: https://www.greenseas.ro/, read on 23 December 2026. robots.txt allows everything; the footer has a
copyright line. English at `/`, Romanian at `/ro/`, every page in both languages.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order.

| Original (EN / RO) | Here |
| --- | --- |
| Home / Prima Pagina | `/`, `/ro` |
| Services / Servicii | `/services`, `/ro/servicii` |
| Portfolio / Portofoliu | `/portfolio`, `/ro/portofoliu` |
| Quality Management / Managementul Calitatii | `/quality-management`, `/ro/managementul-calitatii` |
| Contact | `/contact`, `/ro/contact` |
| Header button "Make an Appointment" | the first button on the home page and the band at the end of every page; the header button is the phone number |
| Home link to the cargo-hold washing leaflet (PDF) | `/cargo-hold-washing`, `/ro/spalare-magazii`, linked from home, services and footer; the PDF is linked there |
| Contact form and footer form | not copied: link to the official contact page, plus a prefilled e-mail |

## Sources and decisions

- Cargo-hold washing: equipment from the leaflet of November 2011; the speed is written "up to 700 m² per hour" in both languages. The figures carry their year.
- Services: each language follows its own page of the source; the crane row names davits and derricks in both.
- Welding approvals are shown with a request to ask for those in force.
- The client list keeps all 42 + 4 names, with the usual spelling of names and places (Fleet Management, Mediterranean, Tallinn, Bremen, Šibenik).
- Contact details are those of the contact page. No contact persons and no Bureau Veritas logo.
- "Our base in the port" shows the building with the company's name, from the leaflet.

## Placeholders for the company

- Quality certificate in force: number, issuer, validity.
- Registered company name, tax number, trade register number.
- A few completed works: ship, work, year, photos.

## Questions for the company

- What is the power of the third residual-water pump?
- What washing speed should the page give?
- Which equipment should both languages list under services?
- Which welding approvals and which quality certificate are in force?
- Which clients may the page name?

## For the next site

- Two languages with English at the root: `src/app/(en)` and `src/app/(ro)/ro`, taken from valtryp and swapped.
- `Ship`: services numbered on a ship profile (`public/ship.svg`); positions are per cent, the numbers are HTML, so they do not shrink. Hidden on phones, where the list is enough.
- The first photo comes from inside the leaflet PDF (`pdfimages -all`), 1518 px wide, larger than any photo on the pages.
- Logo traced from a 375 px copy with `potrace`; ring, waves and small letters redrawn, because a trace loses thin lines.
- A mask drawn with ImageMagick needs `+antialias`, or its edge is traced as a ring.
- Romanian menu labels plus a phone button need 1240 px before the bar fits.
