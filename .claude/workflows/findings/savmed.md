# savmed

Official website: https://savmed.ro/ (read 23 December 2026, Romanian only, a plain copyright line in the footer).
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

## Open placeholders

- Prices of consultations, tests and treatments.
- Days for recovery, cardiology, neurology, pediatrics, nutrition and occupational medicine ("Cu programare" or "Întrebați la telefon" for now).
- Opening hours on Sundays and legal holidays. On legal holidays the page says that the hours may differ.
- How to prepare for sample taking, when and how results are given.

## Questions for the centre

- Are the opening hours, sample-taking day, list of physicians, MedLife collaboration and insurance contract still current? They carry no date, so the pages ask visitors to phone first.
- Does "Luni, de la ora 13" apply to both gynaecologists? It is shown for the speciality.
- Are diabetes, rheumatology, psychiatry, ENT, internal medicine, oncology and urology consultations available? They are listed as services, without a physician, so visitors are asked to phone.
- Spelling of the physicians' names: kept as the centre writes them.
- Dr. Scarlatescu is shown as "medic specialist" in recovery and "medic primar" in nutrition, as published.

## Choices to check

- The photos are 350 px wide, so they are never shown larger. The first screen uses the sign of the centre, redrawn as SVG (`src/components/Sign.tsx`): two ellipses for each loop and a cross with rounded ends.
- The four pictures of the TECAR device were left out: they show another company's mark.
- "Curent Teas" is written TENS. Abbreviations in the list of tests are spelled out where the meaning is certain.
- "Diabet, nutritie si boli metabolice" is a speciality without a physician, while nutrition has one. The page asks visitors to phone only about diabetes and metabolic diseases.
- The centre's superlatives and the words "new" and "from this month" were left out.

## For the next site

- A small logo made of simple shapes: fit ellipses to points of the enlarged picture and write the paths by hand. The result is cleaner than a trace.
- `figure` has a default side margin: set it to 0.
