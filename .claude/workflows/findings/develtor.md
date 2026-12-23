# develtor (DEVELTOR SRL, Târgu Mureș)

Source: https://develtor.ro/, read on 23 December 2026. English only, so this site is in English too.
No robots.txt, no terms page, only an "All rights reserved" line in the footer.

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

## Where official pages differ, and what is used here

- Address: Str. Evreilor Martiri nr. 4 on the home and contact pages; Str. Câmpului nr. 15 on the certificates (2019, 2020)
  and in the list of works (2020). The first is used, the second is mentioned on the contact page.
- Depth: "up to 1500 meters" and "up to 4500 meters" in the text. The depths from the list of works are used.
- DEPOGAZ works: the news say 7 and 12 wells at Sarmasel, the list names 6 and 11. Both are shown.
- CABOT 900: the depth in feet and the derrick floor height do not match the other columns. Left out, marked "To be confirmed".

## Placeholders for the company

- ISO certificates in force (the published ones run to July 2022 and July 2023); number and date of the ANRM certificate.
- Number of rigs of each type, derrick floor height of the CABOT 900.
- Works since August 2020.
- Office hours.

## Left out on purpose

- Direct mobile numbers and personal e-mail addresses of the staff: the contact page links to the official one.
- The undated statement about years without accidents.
- The bank account in the footer of the list of works.

## For the next site

- Structure taken from `picoral` (JSON blocks, plain CSS). New blocks worth reusing: `Depths` (bars down from the surface on wide
  screens, rows on small ones, one list in the DOM), `Rigs` (specification table that keeps its columns on phones, with the
  label above), `Works` (seven columns that stack below 1024 px), `Certificates`.
- The largest photos are 565 x 360, so the first screen is a split and no photo is shown full width.
- The best logo was inside a PDF (`pdfimages`), much larger than the one in the page.
- `display: grid` on table rows removes the table semantics: `role="table"`, `row`, `cell` put them back.

## Questions for the company

- Which address is right for visits: Str. Evreilor Martiri nr. 4 (contact page) or Str. Câmpului nr. 15, 540175 (documents of 2019 and 2020)? The page shows the first and asks visitors to confirm by phone.
- Which depth can be reached: 1,500 m or 4,500 m?
- How many permanent employees are there today? No figure is shown.
- Are there client recommendations to show?
