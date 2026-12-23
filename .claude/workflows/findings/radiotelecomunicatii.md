# radiotelecomunicatii

Source: https://radiotelecomunicatii.ro/ (Romanian, with a shorter English version; read in December 2026).

## Menu

The bar keeps the original labels and order. Servicii and Echipamente open as dropdowns, with the groups of the original index pages and of the four picture links on the home page.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| English | link at the end of the menu, to the same page in English |
| Servicii | `/servicii`, with sections for each field |
| Radiotelecomunicatii (home page, Servicii) | `/radiocomunicatii`: the services common to all clients once, then what is specific to each of the three groups |
| Semnalizare speciala (home page) | `/servicii#semnalizare-speciala` |
| Monitorizare GPS (home page), EasyTrack, AVL | `/monitorizare-gps`, with a link to the EasyTrack PDF |
| Infrastructura IT (home page), Sisteme de telecomunicatii | `/servicii#infrastructura-it`, `/servicii#telecomunicatii` |
| Echipamente: mobile, portable, repeaters, antennas, accessories | `/echipamente`, one section for each, with links to the manuals |
| Noutati | `/noutati` |
| Colaborari | `/colaborari` |
| Contact, contact form, pro forma form | `/contact`; the forms became e-mails with the same fields already written |
| Home, Services, Radio communications, Equipments, Opportunities, Contact (English) | `/en`, `/en/services`, `/en/radio-communications`, `/en/equipment`, `/en/opportunities`, `/en/contact` |

## Placeholders on the pages

- Models of light bars and sirens (`/servicii`, `/en/services`).
- Opening hours, tax number and trade register number (`/contact`, `/en/contact`).

## Questions for the firm

- Which phone numbers apply now, for Oradea and for Deva? Is the Deva section open to visitors?
- Which radio models, repeaters and antennas are supplied now, and with what warranty?
- Is the offer of reconditioned equipment still open?
- Which light bars and sirens are supplied?
- Which manufacturers does the firm represent today?
- Which version of EasyTrack is offered?
- Are there photos of the firm's own installations?

## Choices

- Reconditioned equipment is shown without quantities, with a request to phone first.
- The propagation map carries its date, April 2009.
- Card for CP140: the picture shows the CP160 of the same series, and the card says so.
- Product pictures are about 200 px wide and are never enlarged (`Picture.tsx` sets the limit).

## For the next site

- First screen: `src/components/Scene.tsx`. Mast, signal line and vehicle are separate drawings; only the straight parts of the line stretch, so the drawing fits every width without shrinking.
- Two languages: `src/i18n/lang.ts` keeps the language of the page in a React `cache()`, set by the layout and by the page, so blocks need no language prop. `other` in each page file gives the address for the language link.
- Logo: a striped logo of 253 px was redrawn as rectangles, row by row, instead of traced.
- `next/font/google` sometimes fails to fetch during a build (`module-not-found` in `internal/font/google`): run the build again.
