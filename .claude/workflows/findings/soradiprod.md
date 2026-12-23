# soradiprod

SORADI PROD SRL, Sibiu: importer of furniture fittings with a shop, and a workshop for furniture made to order.
Source: https://soradiprod.ro/ (read 23 December 2026). No robots.txt or terms page. Romanian only.

## Original menu and where each item went

Flat, three items, no groups. The logo leads to the first page.

- Magazin: `/magazin` (list of fittings, 21 photos in four groups: `#manere`, `#sertare`, `#blaturi`, `#cadre`)
- Atelier producție: `/atelier` ("Proiectare" and "Portofoliu lucrări" are sections there; `#oferta` is new)
- Contact: `/contact`
- Top bar with phones and e-mail: the first phone in the header, marked "Atelier" because the shop has its own numbers; everything in the footer
- Footer columns Magazin and Atelier producție: kept in the footer. The column "Utile" (links to other sites) was left out.

## Open placeholders

- Atelier: lead time, warranty, delivery and assembly, area served for measurements, dated photos of finished works.
- Contact: tax code, trade register number, payment methods.

## Choices

- Hours: those of the footer, with days and Saturday. Visitors are asked to phone first.
- Holiday closure: "23 - 27 dec" and "31 dec - 7 ian", shown for the shop, with a request to phone; the workshop asks visitors to phone.
  Question: is the workshop closed on the same days? `holidays` and `holidayNotice` in `content/globals/company.json`
  drive the black strip and "open now"; the strip disappears after 7 January 2027.
- "Peste 10 ani" is the company's own text. Question: in which year was the company founded?
- Testimonials are the company's own, word for word, with diacritics added.
- Alt texts of the portfolio photos describe only what is visible. Question: what was built, where and when?
- The large pictures on the original home and contact pages are not used. Question: can the company send photos of the shop and the workshop?
- Only the eight companies listed under "Colaborăm cu" are shown as partners, not other brands visible in photos.

## For the next site

- A pencil drawing on white paper becomes white lines on a brand colour with CSS alone, without a copy in git:
  `filter: invert(1) brightness(3) contrast(1.2); mix-blend-mode: screen`. Raise brightness before contrast, or thin lines vanish.
- One linked picture with many logos can be cut into cells with `overflow: hidden` and percentages (`Brands` in `src/blocks/Simple.tsx`).
- With three short menu items the bar fits from 768 px.
- Nominatim (OpenStreetMap address search) refuses robots for `/search` in its robots.txt. Do not use it from scripts.
