# elisconart

Prototype for S.C. ELIS-CONART S.R.L., building contractor (Negrești, Vaslui county; works mostly around Iași).

## Sources

Official site: http://elis-conart.ro/ (pages `/`, `/despre-noi/`, `/servicii/`, `/ansamblu-locuinte-bucium/`, `/portofoliu/`
with its three tabs, 15 project pages under `/proiect/`, `/certificari/`, `/recomandari/`, `/contact/`).
The street address comes from the certificate shown on `/certificari/`. No other source was used.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | logo, and "Pagina de început" in the footer |
| Despre noi | `/despre-noi` |
| Servicii | `/servicii`, with a dropdown to the sections of the page |
| Proiecte în desfăşurare | `/ansamblu-locuinte-bucium`, same label |
| Portofoliu (tabs: Toate, Construcții civile, Reabilitări, Amenajări interioare) | `/portofoliu`, the tabs became the dropdown; works shown only under "Toate" are in "Alte lucrări" |
| Certificari | `/certificari` |
| Recomandări | `/recomandari` |
| Contact | `/contact`; the message form became phone and e-mail buttons |

Order and labels are kept. Project pages: `/portofoliu/<same slug as the original>`.

## Decisions

- Code base: the small static code of the `arnold` branch. Own blocks: `duo`, `areas`, `groups`, `quotes`, `call`.
- Colours from the logo: red `#bf1d2e`, near-black `#221f1f`. The logo is redrawn as SVG. Motif: its four-pane window, used
  for the first screen (photo, title and red pane, with white bars between) and for the list marks.
- Photos are resized WebP copies in `public/images/`, a selection of 4 to 9 per work.
- The photos of `/portofoliu/reabilitare-si-extindere-casa-iasi` are cropped by a strip with the printed date.
- The Bucium houses are dated 2017–2018, after the site photos; the menu keeps the original label.
- Floor plans are cropped to the drawing; the areas are in one table on the page.
- Works planned for completion in 2017 and 2018 are shown with "planificată pentru".
- The ISO 9001 certificate is shown with its period, 2018–2021, and visitors are asked to request the current one.
- "La roșu" and "la cheie" photos are captioned with place and year only.

## Technical lessons

- `add-photos.mjs` writes `variants`; `src/components/Picture.tsx` here builds `srcset` from them, and the gallery uses it too.
- Photos rotated in WordPress (`-e<number>` in the file name) can keep an old EXIF orientation. Look at each one after conversion.
- A small `.areas` table turns each row into a list on phones, with the column names from `data-label`.

## Open placeholders

- Phone hours and an address in Iași, if there is one.

## Questions for the firm

- What are the opening hours, and is Str. Decebal nr. 89, Negrești the address for customers?
- Are any of the houses at Bucium still for sale, at what price, and which areas apply?
- Which ISO certificate and which authorisations (categories A, B, C) are in force now?
- When were the houses at Valea Adâncă and Rediu finished?
- Years for FabLab, the Goruni mansard, the Nicolina house, the CUG retaining wall and the metal stairs?
- Is the LinkedIn page the right one to show?
