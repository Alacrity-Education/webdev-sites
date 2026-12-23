# savmed

Source: https://savmed.ro/. Romanian only.
A medical centre with one address in Vălenii de Munte: consultations, sample taking, ultrasound, physiotherapy, massage. Appointments by phone or e-mail.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`; its five tiles are the five rows under "Servicii" |
| Servicii | `/servicii` |
| Medici | `/medici`, same order |
| Galerie foto | `/galerie-foto` |
| Programari | `/programari`, the highlighted button |
| Consultatii de specialitate (tile) | `/servicii#consultatii` |
| Analize medicale (tile and Servicii) | `/servicii/analize`, with a search box |
| Ecografie (tile and Servicii) | `/servicii#ecografie` |
| Fizioterapie (tile), Recuperare, TECAR (Servicii) | `/servicii/recuperare` |
| Intretinere corporala, masaj (tile and Servicii) | `/servicii#intretinere-corporala` |

The original menu is flat, so this one is too, with the same order and labels.

## Questions for the firm

- Prices of consultations, tests and treatments?
- Which physicians consult now, on which days and hours?
- Opening hours, sample-taking day, MedLife collaboration and insurance contract in force?
- Does "Luni, de la ora 13" apply to both gynaecologists?
- Are diabetes, rheumatology, psychiatry, ENT, internal medicine, oncology and urology consultations available?
- Opening hours on Sundays and legal holidays?
- How to prepare for sample taking, when and how are results given?

## Choices

- The request to confirm doctor, day and hour stands above each list.
- Names and titles are kept as the centre writes them.
- The first screen uses the sign of the centre, redrawn as SVG (`src/components/Sign.tsx`): two ellipses for each loop and a cross with rounded ends.
- Photos are shown at up to 350 px.
- Abbreviations in the list of tests are spelled out where the meaning is certain.
- The dark red stays here; medclass has a light footer.

## For the next site

- A small logo made of simple shapes: fit ellipses to points of the enlarged picture and write the paths by hand. The result is cleaner than a trace.
- `figure` has a default side margin: set it to 0.
