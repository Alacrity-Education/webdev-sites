# soradiprod

SORADI PROD SRL, Sibiu: importer of furniture fittings with a shop, and a workshop for furniture made to order.
Source: https://soradiprod.ro/ (read 23 December 2026). No robots.txt, terms page or copyright notice. Romanian only.

## Original menu and where each item went

Flat, three items, no groups. The logo leads to the first page.

- Magazin: `/magazin` (list of fittings, 21 photos in four groups: `#manere`, `#sertare`, `#blaturi`, `#cadre`)
- Atelier producție: `/atelier` ("Proiectare" and "Portofoliu lucrări" are sections there; `#oferta` is new)
- Contact: `/contact`
- Top bar with phones and e-mail: the first phone in the header, marked "Atelier" because the shop has its own numbers; everything in the footer
- Footer columns Magazin and Atelier producție: kept in the footer. The column "Utile" had only links to other sites and was left out.

## Open placeholders

- Atelier: lead time, warranty, delivery and assembly, area served for measurements, dated photos of finished works.
- Contact: tax code, trade register number, payment methods.

## Choices

- Hours: the footer gives days and Saturday, the contact page only the interval. The footer is used. Visitors are asked to phone first.
- Holiday closure: "23 - 27 dec" and "31 dec - 7 ian", published without a year on a home page last changed on 9 December 2026,
  so read as 2026 and 2027. It does not say shop or workshop, so it applies to both. `holidays` in `content/globals/company.json`
  drives the black strip and "open now"; the strip disappears after 7 January 2027.
- "Peste 10 ani" is the company's own undated text. No founding year is computed.
- Testimonials are the company's own, word for word, with diacritics added.
- Portfolio photos have no captions at the source, so the alt texts describe only what is visible.
- The large pictures on the original home and contact pages are not used: they do not show the shop or the workshop.
- Only the eight companies listed under "Colaborăm cu" are shown as partners, not other brands visible in photos.

## For the next site

- A pencil drawing on white paper becomes white lines on a brand colour with CSS alone, without a copy in git:
  `filter: invert(1) brightness(3) contrast(1.2); mix-blend-mode: screen`. Raise brightness before contrast, or thin lines vanish.
- One linked picture with many logos can be cut into cells with `overflow: hidden` and percentages (`Brands` in `src/blocks/Simple.tsx`).
- With three short menu items the bar fits from 768 px.
- Nominatim (OpenStreetMap address search) refuses robots for `/search` in its robots.txt. Do not use it from scripts.
