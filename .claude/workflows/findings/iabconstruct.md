# iabconstruct

Source: http://iabconstruct.ro/ (Romanian only), read on 23 December 2026. `robots.txt` holds no rules; there is no terms page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prezentare | `/prezentare` |
| Casa verde | group "Casa verde": `/casa-verde` (Case pasive) |
| Casa verde > Fose biologice IMHOF | `/casa-verde/fose-biologice-imhof` |
| Casa verde > Ministații de epurare SBR | `/casa-verde/ministatii-de-epurare-sbr` |
| Casa verde > Panouri solare | `/casa-verde#panouri-solare`, with a placeholder |
| Construcții | group "Construcții": `/constructii` (Toate serviciile) |
| Construcții > six services | `/constructii/<service>`, same order and labels |
| Tâmplărie PVC | `/tamplarie-pvc` |
| Realizări | `/realizari` (list of works at `#lista`) |
| Contact | `/contact` |
| Întreabă specialistul | group "Clienți": `/contact#intrebati-specialistul`, linked to the company's form |
| Sfatul nostru | group "Clienți": `/sfatul-nostru` |
| Cerere ofertă | group "Clienți": `/cerere-oferta`, linked to the company's form |

## Placeholders and questions for the company

- What are the opening hours (`/contact`)?
- Until when are the ISO 9001 (CertRom, ID C2644) and ISO 14001 (CertRom, ID M1234) certificates valid (`/prezentare`)?
- Which solar panels do you sell or fit (`/casa-verde#panouri-solare`)?
- In which year was each work done, and which recent works should be added (`/realizari`)?
- Which Rehau profiles, colours, sills and shutters do you offer now (`/tamplarie-pvc`)?
- How often does an SBR station need emptying? The page shows 1-2 years and asks visitors to confirm.
- What slope does the drain pipe after an SBR station need?
- What area did the work at Farmacia Antoniu cover (`/realizari`)?
- Where exactly is the work point? OpenStreetMap has no result for the street, so there is no map link.
- Are both mobile numbers and the work point in Str. Constantin Brâncoveanu the ones customers should use?
- May the photos of private homes stay? They carry no house number here.

## Choices

- Photos are resized WebP copies; date stamps and signs of other companies are cropped out.
- The logo is redrawn as SVG in one flat red, as on the company's own banner.
- First screen: the logo's sphere is cut by two gaps with a thin bar between them. The red area, the bar and the photo repeat it.
- Works without a published size (Str. Salcâmilor, Bd. Mihai Eminescu) appear only among the photos.

## For the next site

- A photo of the company's own banner or work clothes can confirm the logo, the phone numbers and the list of services.
- A small logo on squared curves is quicker to redraw by hand from a 16 times enlargement than to clean up after `potrace`.
- `tiles` (services with a photo, rows on phones) and `refs` (works by kind, name, place and size) can be reused.
