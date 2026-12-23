# elproco

Source: https://elproco.ro/ (Romanian only: home, six product pages, references, photo gallery, about, request form; read in December 2026).

## Menu

| Original | Here |
| --- | --- |
| Produse, with six products under it | dropdown "Produse": `/produse` and one page for each product |
| Referințe | `/referinte`: signalling works by locality, `#instalatii-electrice` |
| Poze referințe, with nine entries in a side list | dropdown "Poze referințe": `/poze-referinte`, one section for each place; "Produsele" is covered by `/produse` |
| Despre noi | `/despre-noi`: company, certificates by year, contact |
| Formular de cerere informații | the highlighted button, `/cerere-informatii`: phone, e-mail with the form's headings filled in, link to the form |
| Prima pagină | the name in the header, `/` |

## Questions for the firm (pages still to be filled)

- Working hours, CUI and trade register number (`/despre-noi`)?
- ANRE attestation and ISO certificates in force: type, number, edition, validity (`/despre-noi`)?
- Works after May 2016 (`/referinte`)?
- Which of the products are supplied today, and which standards do the controllers meet now (the product pages show those of 2013)?
- Is there a logo to use instead of the name set in type?
- May the two mobile numbers of the staff be shown too?

## Choices

- Product data carry "mai 2013" and the lists of works "mai 2016" in their headings, with a request to phone first.
- Certificates are shown only by the year in which they were obtained.
- The number of localities on the home page is counted from the list on `/referinte` when the site is built.
- Colours: the green of a signal head's housing, with amber as the accent. There is no logo, so the name is set in Overpass, a typeface drawn after road signs.
- Photos are linked. `public/images/vtc-06-mini.webp` is a smaller copy of a photo over 1 MB.
- Left out: photos with an advertisement or with recognisable people, and near duplicates.

## For the next site

- First screen: `src/components/Crossing.tsx`, a signalled crossing with a real push button. It runs one cycle only when pressed, so nothing moves by itself. `aria-live` announces each phase.
- `src/components/Picture.tsx` (`Captioned`): rows of photos of different shapes at one height, with only `flex` and the ratio of each photo.
- `src/data` reads only the files directly in `content/pages/`. For an address such as `/produse/automat-vsf`, name the file `produse-automat-vsf.json` and put the slash in `slug`.
- Tables with three columns also need `stack` (rows as lists on phones): at 320 px a column of colour codes widened the page.
