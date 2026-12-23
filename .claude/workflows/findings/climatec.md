# climatec

Source: https://www.climatec.ro/ (Romanian only, seven pages, read in December 2026).

## Menu

The original menu is flat, so this one is too. Same labels and order.

| Original | Here |
| --- | --- |
| Home | `/`: kinds of buildings, stages of a job, equipment, phone |
| Despre noi (`/despre_noi.html`) | `/despre-noi`: `#compartimente`, `#en-gros`, `#calitate` |
| Clienti (`/clienti.html`) | `/clienti`: the same works, grouped by kind of building (`#hoteluri`, `#industrie`, `#birouri`, `#locuinte`, `#banci`, `#muzee`, `#institutii`, `#restaurante`, `#petrom`) |
| Produse (`/produse.html`) | `/produse`: `#echipamente`, `#etape`, `#immergas` |
| Galerie foto (`/galerie_foto.html`) | `/galerie-foto`: 34 photos in four groups, and a link to the full gallery |
| Furnizori (`/furnizori.html`) | `/furnizori`: the same 14 names |
| Contact (`/contact.html`) | the highlighted button, `/contact`. The form is linked, not copied |

## Choices

- Photos are linked. Captions follow the names of the photo files and the list of works. Photos with people, number plates or other firms' signs are left out.
- The originals are 600 px wide, so no photo is shown much larger than that.
- The equipment on `/produse` is the list of suppliers, sorted by use.
- "Muzeul Municipiului", "Patinoarul Moghioroș", "Hotel Amzei" and the Baba Novac branch stand once in the list of works.
- ISO 9001 comes from the text in the picture at the top of the original home page (`images/flash.jpg`). It carries its year, 2006, in the heading, and visitors are asked to request the certificate and authorisations in force.
- The home page opens with black on the logo's cyan. White on that cyan is hard to read; black gives a contrast of about 9 to 1.
- `public/og.jpg` is a capture of the first screen.

## Questions for the firm (pages still to be filled)

- Which address and telephone numbers apply now? Working hours?
- CUI and trade register number (`/contact`)?
- Certificates and authorisations in force: type, number, validity (`/despre-noi`)?
- Which suppliers and products are available now? Is the firm still an importer of Immergas?
- From which years are the works, and are there newer ones to add?
- Larger photos, and the logo as a vector file?

## For the next site

- The motif is the house of the logo: `.house-cut` in `src/app/globals.css` cuts the photo with `clip-path`, so the linked file stays unchanged.
- The logo exists only inside a picture: its shapes are redrawn as polygons and its letters traced with `potrace` from a 12 times enlargement, one mask for each colour.
- `src/blocks/Kinds.tsx`, `Steps.tsx`, `Brands.tsx`, `Gallery.tsx` and `Jump.tsx` are small and hold no text of their own.
- Six short menu items and a button fit from 1100 px.
