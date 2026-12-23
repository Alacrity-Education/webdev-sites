# justconsulting

Source: https://justconsulting.ro/ (read on 23 December 2026), Romanian only. Dealer of drilling rigs and
geotechnical equipment in Măgura, Mihăești, Vâlcea county.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| JUST CONSULTING | Acasă `/` |
| PRODUSE | Produse (dropdown), "Toate produsele" `/produse` |
| BERETTA (side menu) | `/produse/beretta`, one page per model under it (30) |
| CASAGRANDE | `/produse/casagrande` |
| PAGANI | `/produse/pagani`, one page per model under it (5) |
| CMO | `/produse/cmo` |
| STA | `/produse/sta` |
| POMPE DE NOROI | `/produse/pompe-de-noroi`, with the uphole-velocity calculator |
| ECHIPAMENT FORAJ | `/produse/echipament-foraj` |
| ECHIPAMENT GEOTEHNIC | `/produse/echipament-geotehnic` |
| ACCESORII | `/produse/accesorii` |
| EXPOZIȚII | `/expozitii` |
| GALERIE FOTO | `/galerie-foto` |
| PORTOFOLIU | `/portofoliu` |
| CONTACT | `/contact`; the contact form is linked, not copied |

The right-hand product menu became the dropdown, in the same order.

## Content choices

- The model lists and their data come from the model pages of the source; series names are the firm's own.
- Series ranges on the home page are computed from `content/machines/`, so they always agree with the model pages.
- The two Pagani accessories are described from their brochures.
- Pictures are linked. Two are crops from the firm's brochures (`public/images/t44-gt.webp`, `t55.webp`).
- The logo is traced from the published picture, without the anniversary number on the globe.
- The ISO 9001 certificate is given with its published validity (27 October 2019).
- Exhibitions show at most four photos each.

## Placeholders

- Opening hours (`/contact`).

## Questions for the firm

- Which brands are represented today? Are American Augers, KAESER, Tecso and ENI Austria still in the offer?
- Which of the listed models can be ordered now?
- Is there a current quality certificate, and until when is it valid?
- What are the opening hours?
- What are the technical data of the Beretta 150-2V and 55-2V rotary heads, and the diameters the PRT 168 chuck takes?
- Which e-mail address should receive offer requests? The site uses office@ for the button and shows both on `/contact`.
- Which T57 version was supplied to Terra Tehno Foraj and to Rustrans?
- Is there a version of the logo in vector format?

## For the next site

- Machines as data: `content/machines/*.json`, one template `src/app/produse/[brand]/[model]/page.tsx`, and
  `src/components/Finder.tsx` to filter by series and sort by weight or torque. A `#seria-4` link opens the list already filtered.
- Client photos on a model page come from the portfolio by matching the model name in the alt text.
- `src/components/Table.tsx`: rows become cards under 832 px, three values per line; two-column tables stay as they are.
- `src/components/Photos.tsx`: photo grid with an enlarged view in a native `<dialog>`, without a library.
- A white logo with `potrace`: separate the layers by brightness and saturation first, then trace each at 16 times its size.
