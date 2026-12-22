# canivet

Clinica Veterinară Canivet, Str. Cireșului 35, sector 2, București. Source: https://canivet.ro/ (read on 22 December 2026).
Five pages in Romanian, with a lean structure and plain CSS.

## Original menu and where each item went

The original has no menu: one page with section headings, then three links in the footer. The bar is therefore flat.

| Original heading or link | Here |
| --- | --- |
| Servicii Medicale | `/servicii-medicale`, one row for each subheading; summary on the front page |
| Locație, Adresa, Program | `/locatie-program`; hours and phones in the first screen, address and map at the end of the front page |
| Servicii Speciale | `/servicii-speciale` |
| Pet Shop | `/pet-shop-farmacie` |
| Farmacie veterinară | `/pet-shop-farmacie#farmacie` (two lines, too little for its own page) |
| Termeni și condiții, Politica de confidențialitate, Despre cookie-uri | footer, links to the official pages |

"Locație" stands last in the bar, where visitors look for contact details.

## Sources and decisions

- Hours (Monday to Friday 12-20, weekend closed) have no date on the source, so every place that shows them asks visitors to phone first. "Open now" is not claimed; only the published hours of today are named, and on legal holidays the text asks to phone.
- The point on the map comes from the clinic's own map; OpenStreetMap has number 35 within about 20 m of it.
- "obstetico - ginecologice" is written "obstetrico-ginecologice". "citoscopie" is kept as published; the clinic should confirm whether it means "cistoscopie".
- Phone numbers are grouped as the clinic writes them.
- The company name is written "CANIVET SRL" on its own pages; the site uses only the clinic's name.

## Placeholders on the pages

Doctors, prices, animals treated, how to book, out-of-hours arrangements, what intensive care and ophthalmology cover,
grooming prices and duration, current stock and brands, holiday hours, a photo of the entrance, public transport, parking.

## For the next site

- The source has no photographs. The first screen uses its own dog and cat silhouettes, traced with `potrace` from a 100 px high GIF (enlarge 16 times, blur, threshold), standing on the white panel with the hours.
- `https://api.openstreetmap.org/api/0.6/map?bbox=...` answers curl's default name and is enough for a street map of about 800 m (`public/harta-strazi.svg`). Labels are SVG text in `StreetMap.tsx`, larger on phones, where the minor ones are hidden.
- `<use href="/file.svg#id">` keeps large paths out of the HTML.
- In a multi-column list use padding on the items: margins make the columns start at different heights.
- Three columns of long medical words ("otorinolaringologie") beside a heading column need about 1024 px; below that the heading goes above them. Test 900 px too: the usual test widths missed a 3 px overflow.
- For a share image made from a page, open it with JavaScript off, or React puts the page back.
