# axaintlconstruct

Source: https://axaintlconstruct.ro/ (Romanian and English), read on 23 December 2026.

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

## Questions for the company

- Certificate in force, team, equipment, recent turnover (`/despre-noi`)?
- Prices, completion times, guarantees, area served (`/oferta`)?
- Year, area and client of each work; names of the two buildings under "Alte imagini"; larger photos (`/lucrari`)?
- Opening hours, registered office, tax code, trade register number (`/contact`)?
- Which address, phones, fax and director apply? Those of the Romanian contact page are used in both languages.
- Which is right: "str. Aricescu nr. 33" or "Str. Avicescu Nr. 36"? Both are copied as published.

## Choices

- Str. Boteanu nr. 6 is published as the working address, not as the registered office.
- The Romanian list of works is used in both languages. The grouping by kind is ours.
- The form "Biserica Armeană" of the list is used.
- Client names are copied as published.
- ISO 9001:2000: the enlarged mark (`images/iso9001_mare.gif`) gives the number 75.100.20033, and the page asks the reader to request the certificate in force.
- The U.E.P.C. mark is left out.
- In the English text, "turnkey" stands for "la cheie".
- "Hale metalice" is "metal halls" in English, as on the company's own English pages.
- Headings carry the date of the texts and works, and texts avoid "until now".
- Logo: the published one is an animation. The broken ring is redrawn from it, the name beside it is set in the site's font.
- Two photos of people that belong to no named work (Despre noi, Oferta) are left out.

## For the next site

- Photos of 250 px: show them at their own size in rows (name left, photos right) and put a drawing, not a photo, on the first screen.
- The beam on the first screen is CSS only (`.beam` in `globals.css`): four grid cells with flanges, cables as background gradients, two beams of two on narrow screens through a container query.
- Three columns with text of different length over a photo: `grid-template-rows: subgrid` keeps headings, lists and photos on common lines.
- Two languages: copied from constructbm (`Shell.tsx`, `LangSwitch.tsx`, one root layout per language).

## Sources of the pages

- Contact: [Romanian](https://axaintlconstruct.ro/contact.html) and [English](https://axaintlconstruct.ro/eng/contact.html) contact pages. Visitors are asked to phone before a visit.
- Works: the [Romanian list](https://axaintlconstruct.ro/lucrari.html), the [English list](https://axaintlconstruct.ro/eng/lucrari.html) and the [photo pages](https://axaintlconstruct.ro/lucrari1.html). S+P+3E means basement, ground floor and three floors.
- About us: [Romanian](https://axaintlconstruct.ro/about.html) and [English](https://axaintlconstruct.ro/eng/about.html).
- Offer: [Romanian](https://axaintlconstruct.ro/oferta.html) and [English](https://axaintlconstruct.ro/eng/oferta.html).
- Certificate: TÜV Rheinland/Berlin-Brandenburg România, number on the published mark 75.100.20033.
