# electroexim

Source: https://electroexim.ro/ (read on 23 December 2026) and the company's own generator sites linked from it.
Static site: four pages, menu in English, body text in Romanian and English.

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

## Content choices

- Rental range 22–550 kVA, from the main site. The table of the rental site is linked.
- Second-hand range and models come from the second-hand site, with a request to phone for what is in stock.
- Rental conditions and options come from the rental site.
- Opening hours, telephone assistance and the technical service number come from the contact page of the generator site; the hours are shown with "phone first".
- The ten exported transformers are shown with their power; the voltage is a question for the company.
- "Photovoltaic modules" is the term of the project's equipment list.
- Refineries keep the place names the company uses. The Aba substation is shown by name.

## Photos

- Project photos are crops of the company's posters (`public/foto/`), without the printed text, shown in four columns so that they stay sharp.
- Three camera files of 2 to 3 MB were resized. All other photos are linked.
- The logo is redrawn from its published 264 px picture, without the line about generators.

## Placeholders

- Prices of new and second-hand generators, warranty terms, rental prices, minimum rental period.
- Year of each project.
- Current quality management certificate (number, issuer, validity); tax number (CUI).

## Questions for the company

- What is the voltage of the ten transformers exported to Iraq?
- What was the company's part in the Aba substation?
- Which rental range and conditions apply now: 22–550 kVA?
- Which second-hand generators are in stock?
- In which year was each project done?
- Which quality management certificate is in force?

## For the next site

- Two languages: one content file per page and language with a shared `key`; `getTwins()` gives the language switch its table.
- `src/components/Shell.tsx` holds the whole document, so both root layouts and `global-not-found.tsx` share it.
- A title in the sky of a wide photo works only from about 1200 px; below that the title stands above the photo.
- `a[href^='tel:'] { white-space: nowrap }` also stops a button such as "Technical service: +40 ..." from wrapping, which widened the page at 320 px. Let the button wrap and join the digits with non-breaking spaces.
