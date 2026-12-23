# greenseas (Green Seas LTD, Constanța)

Source: https://www.greenseas.ro/, read on 23 December 2026. robots.txt allows everything, no terms page, only a
copyright line (2011) in the footer. English at `/`, Romanian at `/ro/`, every page in both languages.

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

## Where official pages differ, and what is used here

- Third residual-water pump: 9 HP in the English leaflet (November 2011), 10 CP in the Romanian one (October 2011). The newer one is used.
- Washing speed: "can achieve 700 sqm/h" in English, "până la" (up to) in Romanian. "Up to" is used in both.
- Romanian services name more equipment (EPIRB, compasses, davits and derricks) than the English ones; each page follows its own language,
  except that the English crane row also names davits and derricks.
- "The only authorised welders" is written without "only": the statement is undated. Welding approvals are shown with a request to ask for those in force.
- Obvious misspellings in the client list are corrected (Fleet Management, Mediterranean, Tallinn, Bremen, Šibenik). All 42 + 4 names are kept.
- The contact persons in the Romanian leaflet of 2011 and the Bureau Veritas logo are left out.

- The slider photo with silos is not used: it does not show the repair base or a ship. "Our base in the port" shows the building
  with the company's name, from the leaflet.

## Placeholders for the company

- Quality certificate in force: number, issuer, validity. The policy names ISO 9001:2008.
- Registered company name, tax number, trade register number.
- A few completed works: ship, work, year, photos.

## For the next site

- Two languages with English at the root: `src/app/(en)` and `src/app/(ro)/ro`, taken from valtryp and swapped.
- `Ship`: services numbered on a ship profile (`public/ship.svg`); positions are per cent, the numbers are HTML, so they do not shrink. Hidden on phones, where the list is enough.
- The first photo comes from inside the leaflet PDF (`pdfimages -all`), 1518 px wide, larger than any photo on the pages.
- Logo traced from a 375 px copy with `potrace`; ring, waves and small letters redrawn, because a trace loses thin lines.
- A mask drawn with ImageMagick needs `+antialias`, or its edge is traced as a ring.
- Romanian menu labels plus a phone button need 1240 px before the bar fits.
