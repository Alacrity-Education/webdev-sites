# axaintlconstruct

Source: https://axaintlconstruct.ro/ (Romanian and English), read on 23 December 2026. The Romanian contact page is dated
31 March 2007, the other pages July 2004. No terms page and no visible copyright line.

## Original menu and where each item went

A flat menu of four items in both languages, so this site has no dropdowns either. Same order and labels.

| Original | Here |
| --- | --- |
| Front page | `/`, `/en` |
| Despre noi / About us | `/despre-noi`, `/en/about-us` |
| Oferta / Offer | `/oferta`, `/en/offer` |
| Lucrări / Our work | `/lucrari`, `/en/our-work` |
| Four pages of photos behind Lucrări | The same page, `#imagini`, one row per work |
| Contact | `/contact`, `/en/contact` |
| Language flags | RO / EN in the menu; leads to the same page in the other language |

## Open placeholders

- Certificate in force, team, equipment, recent turnover (`/despre-noi`).
- Prices, completion times, guarantees, area served (`/oferta`).
- Year, area and client of each work; names of the two buildings under "Alte imagini"; larger photos (`/lucrari`).
- Opening hours, registered office, tax code, trade register number (`/contact`).

## Choices to confirm with the company

- Address, phones, fax and director: the Romanian contact page (2007) is used in both languages. The English one (2004) differs in all of them. `/contact` says so.
- Str. Boteanu nr. 6 is published as the working address, not as the registered office.
- The list of works has 28 different entries in Romanian (the church is listed twice) and 16 in English. The Romanian list is used in both. The grouping by kind is ours.
- "str. Aricescu nr. 33" (list) and "Str. Avicescu Nr. 36" (photo caption) are both copied as published.
- "Biserica Armeană" in the list is "Biserica Armenească" in the photo captions; the first form is used.
- Client names are copied as published, including "Ysselbachsecurity Sistems Austria" and "AEGEF ROM".
- ISO 9001:2000: the enlarged mark (`images/iso9001_mare.gif`) gives the number 75.100.20033, but no issue or expiry date is published, so the page asks the reader to request the certificate in force.
- U.E.P.C.: its mark is on the English front page only and no text mentions it. Left out.
- The English text is rewritten in plain English; "turnkey" stands for "la cheie".
- "Hale metalice" is "metal halls" in English, as on the company's own English pages.
- Texts and works date from July 2004, so headings say so and avoid "until now".
- Logo: the published one is an animation. The broken ring is redrawn from it, the name beside it is set in the site's font.
- Two photos of people that belong to no named work (Despre noi, Oferta) are left out.

## For the next site

- Photos of 250 px: show them at their own size in rows (name left, photos right) and put a drawing, not a photo, on the first screen.
- The beam on the first screen is CSS only (`.beam` in `globals.css`): four grid cells with flanges, cables as background gradients, two beams of two on narrow screens through a container query.
- Three columns with text of different length over a photo: `grid-template-rows: subgrid` keeps headings, lists and photos on common lines.
- Two languages: copied from constructbm (`Shell.tsx`, `LangSwitch.tsx`, one root layout per language).
