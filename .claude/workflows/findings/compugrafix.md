# compugrafix

Read on 23 December 2026. `robots.txt` sets no restriction. No terms page;
the footer has only "Copyright © 2012 - CompuGraFix - All Rights Reserved."

## Original menu and where each item went

The original is flat, in two languages, with English as the default. Both languages are kept.

| Original (EN / RO) | Here |
| --- | --- |
| Homepage / Prima Pagina | `/`, `/ro` |
| About Us / Despre Noi | `/about-us`, `/ro/despre-noi` |
| Services / Servicii | `/services`, `/ro/servicii` |
| Contact | `/contact`, `/ro/contact` |
| Slider with four machines | cards on the home page, details on the About page |
| Footer list of 12 services | home page ("What you can order") and footer, each linked to its section |
| Flag switch | "RO" / "EN" in the header, leads to the same page in the other language |
| ANPC (SAL) badge | text link in the footer |
| EU ODR badge | left out: the EU closed that platform in July 2025 |

## Open placeholders

- Opening hours: the official site says only "three shifts".
- Full company name, CUI, trade register number.
- Large photos of finished orders. The official site does not say which photos show its own work.

## Where the official pages differ

- "Top three in the industry" (English home page) against "a top company" (Romanian). Neither is used.
- Reserve printers: "three more" (English), "more than three" (Romanian). Here: "other printers are kept in reserve".
- Blueback paper is written two ways. Here: BlueBack, as on the Romanian page.
- "In the past seven years" has no date, so no founding year is given.
- Capacity figures and machine models have no date; both carry a request to phone first.
  The 3.2 m on the first screen links to the machine's description, where that note stands.
- Address: "Sos. Odai nr. 235B, Bucuresti 1". The map point is the one from the official contact page.

## For the next site

- Two root layouts and one 404 page: `src/app/(en)`, `src/app/(ro)/ro`, `src/app/global-not-found.tsx`, all through
  `src/components/Shell.tsx`. Content files carry `lang` and `alt` (slug of the same page in the other language).
- The "(on another site)" note for screen readers comes from CSS with `:lang()`, so components need no language prop.
- Small photos (300 px): never shown larger than about their own size. The first screen is a drawing in CSS and SVG instead.
- Map labels are HTML over an SVG without text, so they keep their size on phones.
- The mailto link carries a subject and headings (product, size, quantity). These are ours, not a requirement of the company.
- `overpass-api.de` answers 406 to curl's default name; a generic script name works.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
