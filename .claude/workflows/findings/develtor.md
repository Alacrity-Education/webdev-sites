# develtor (DEVELTOR SRL, Târgu Mureș)

Source: https://develtor.ro/, read on 23 December 2026. English only, so this site is in English too.

## Original menu and where each item went

The original menu is flat, without groups, so this one is flat too, with the same order and labels.

| Original | Here |
| --- | --- |
| Logo, "Home / Oil & Gas" | `/` |
| About Us | `/about-us`, with the three ISO certificates |
| Services | `/services` |
| Personnel | `/personnel` |
| Equipment | `/equipment` (rigs, rigging, camps, well monitoring, reports) |
| HSE | `/hse` |
| Beneficiaries / Experience | `/beneficiaries-experience`, with the PDF list of works as a table |
| NewsFlash | `/newsflash` (three items: 2013, 2018, 2019) |
| Contact (top bar) | `/contact`, the highlighted button |
| Sitemap (top bar) | no page of its own: the footer lists every page |

## Choices

- The depths from the list of works are used.

## Questions for the company (placeholders)

- ISO certificates in force; number and date of the ANRM certificate?
- Number of rigs of each type, derrick floor height of the CABOT 900?
- Latest works?
- Office hours?
- DEPOGAZ works at Sarmasel: 7 and 12 wells, or 6 and 11? Both are shown.
- CABOT 900: what are the depth in feet and the derrick floor height? Marked "To be confirmed".

## Left out on purpose

- Direct mobile numbers and personal e-mail addresses of the staff: the contact page links to the official one.
- The statement about years without accidents.
- The bank account in the footer of the list of works.

## For the next site

- Structure taken from `picoral` (JSON blocks, plain CSS). New blocks worth reusing: `Depths` (bars down from the surface on wide
  screens, rows on small ones, one list in the DOM), `Rigs` (specification table that keeps its columns on phones, with the
  label above), `Works` (seven columns that stack below 1024 px), `Certificates`.
- The largest photos are 565 x 360, so the first screen is a split and no photo is shown full width.
- The best logo was inside a PDF (`pdfimages`), much larger than the one in the page.
- `display: grid` on table rows removes the table semantics: `role="table"`, `row`, `cell` put them back.

## Questions for the company

- Which address is right for visits: Str. Evreilor Martiri nr. 4 or Str. Câmpului nr. 15, 540175? The page shows the first and asks visitors to confirm by phone.
- Which depth can be reached: 1,500 m or 4,500 m?
- How many permanent employees are there today? No figure is shown.
- Are there client recommendations to show?
