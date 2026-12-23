# electroexim

Source: https://electroexim.ro/ (read on 23 December 2026) and the company's own generator sites linked from it.
Small static site: four pages, menu in English, body text in Romanian and in English on the same page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | Acasă `/`, `/en` |
| Products & Services (six cards on one page) | Produse și servicii (dropdown with the same six, in the same order) |
| 1. Export and cross national projects | `/export` |
| 2. Sale of new electric generators | `/generatoare` |
| 3. Rental of electric generators | `/inchirieri` |
| 4. Maintenance and repairs | `/service` |
| 5. Parts and consumables | `/service#piese` |
| 6. Second hand generators | `/generatoare#second-hand` |
| Portfolio | `/portofoliu` |
| Contacts | `/contact` |

The links of cards 2 to 6 to the company's generator sites stay as external links, on the same subject's page and in the footer.
A page about generators that is only in the sitemap, not in the menu (last changed in 2018), is not used.

## Content choices

- Rental range 22–550 kVA from the main site. The rental site has a table of 12–500 kVA (2021): linked, not copied.
- Second-hand range and models from the second-hand site (July 2025), shown with that month and a request to phone.
- Rental conditions and options come from the rental site (2021).
- Opening hours, telephone assistance (24 hours a day, contact page only) and the technical service number come from the generator site's contact page (2021); the hours are shown with "phone first".
- The voltage of the ten exported transformers is left out: the unit in the published title needs confirmation.
- "Photovoltaic modules", as in the project's own equipment list, not "cells" as in its title.
- The place names of the refineries are spelled as published. The site does not describe the company's part in the Aba substation, so the page gives only its name.

## Photos

- Project photos are cut out of the company's posters (`public/foto/`), without the text printed on them. They are small, so they are shown in four columns.
- Three camera files of 2 to 3 MB were resized. All other photos are linked.
- The logo is redrawn from its published 264 px picture, without the line about generators.

## Placeholders

- Prices of new and second-hand generators, warranty terms, rental prices, minimum rental period.
- Year of each project.
- Current quality management certificate (number, issuer, validity); tax number (CUI).

## For the next site

- Two languages: one content file per page and language with a shared `key`; `getTwins()` gives the language switch its table.
- `src/components/Shell.tsx` holds the whole document, so both root layouts and `global-not-found.tsx` share it.
- A title in the sky of a wide photo works only from about 1200 px; below that the title stands above the photo.
- `a[href^='tel:'] { white-space: nowrap }` also stops a button such as "Technical service: +40 ..." from wrapping, which widened the page at 320 px. Let the button wrap and join the digits with non-breaking spaces.
