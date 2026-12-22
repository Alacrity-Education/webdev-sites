# automobileviena

Source: https://www.automobileviena.ro/, read on 22 December 2026. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Service autocamioane | Service > `/service#autocamioane` |
| Service autoturisme | Service > `/service#autoturisme` |
| Service remorci si semiremorci (side list) | Service > `/service#remorci` |
| Reparatii camioane: DAF, Iveco, MAN, Mercedes, Renault, Scania, Volvo (side list, all one page) | Service > `/service#marci` |
| Tractari auto (side list) | Alte servicii > `/tractari-auto`, and the phone bar on every page |
| Reparatii pe asigurare (side list) | Alte servicii > `/service#asigurare` |
| Vanzari piese | `/vanzari-piese` (both lists as a searchable table, with links to the PDFs) |
| Galerie foto | `/galerie-foto` |
| Contact | `/contact` |
| Cariere | `/contact#cariere` |

## Open placeholders

- Opening hours of the workshop and of parts sales. Only towing is stated as non-stop.
- The exact point on a map, and directions for trucks from the motorway exit. The map link is an address search.
- The date of the job notice.

## Choices

- Towing number: the one on the website's contact and towing pages. A photo of the building shows another; captions say which to use.
- Photos are resized WebP copies of the gallery photos (originals 0.5 to 1.9 MB), since drivers open the site on mobile data. Two of the 15 are left out: the office photo with staff and a close-up of a socket panel.
- The part lists are copied as published in May 2012 (120 and 79 rows), checked by counting codes against the PDFs. Rows without a code say so.
- The insurers' names from 2012 are left out.

## For the next site

- Look inside linked PDFs for the logo: `pdfimages` gave one almost three times larger than the website's.
- Check the EXIF orientation of each photo before resizing: one upright photo carried a rotation flag that would have turned it on its side.
- `.block > * + *` also hits the columns of a grid with that class, and pushes the second one down.
