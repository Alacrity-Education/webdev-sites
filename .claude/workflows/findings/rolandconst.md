# rolandconst

Redesign prototype for Roland Const S.R.L., house builder, Malomfalva (Morăreni), Harghita county. Source: https://roland-const.ro/ (Hungarian only, read on 22 and 23 December 2026). `robots.txt` asks for 10 seconds between requests, photos included.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` (Kezdőlap) |
| Akciós ajánlatunk | `/akcios-ajanlatunk` |
| Referencia Munkálatok (group) | group "Referencia munkálatok"; its own page is first: `/referencia-munkalatok` |
| › Régi tipusú parasztház építése | `/referencia-munkalatok/regi-tipusu-paraszthazak`, both houses on one page |
| › Gépi földmunkák | `/referencia-munkalatok/gepi-foldmunkak` |
| Árajánlatkérés | `/arajanlatkeres`, now the highlighted button at the end of the bar |
| Szolgáltatásaink | `/szolgaltatasaink` |
| Rólunk | `/rolunk` |
| Kapcsolat | `/kapcsolat` |
| Típus Házak (home page only) | `/tipus-hazak`, added to the menu, with one page per type (`/tipus-hazak/i` to `/viii`) |

The 22 reference galleries are cards on `/referencia-munkalatok`; a card opens all photos of that building.

## Open placeholders

- Prices, technical content and completion time of the type houses.
- Year, size and client of the reference works.
- Opening hours; founding year, trade register number and tax code.

## Choices

- The special offer page asks visitors to phone first.
- One gallery is shown as "own investment".

## Notes

- The offer page opens an e-mail with the questions of the company's form, plus the number of the type house. Compare the e-mail with the form again if the form changes. The form itself is linked, not copied.
- Photos are linked. The first screen shows one at 680 x 510 px beside a red panel, like the company's sign. Only the covers load with a page; the rest load when a card is opened.
- Floor plans of types I to V have Romanian labels; the page explains every word used on them. Check such a list against all drawings, not only the first.
- The logo is redrawn as outlines from Open Sans in the published proportions and colours. The share picture (`public/roland-const-og.png`) shows the logo and our own drawing of a house.
- Captions of the step-by-step photos describe what is visible. They are ours.
- Code started from the `buildeco` branch. New blocks: `Works` (one card per building, photos in a dialog), `Table` (comparison, stacked on phones), `Columns`, `Quote`.
- With a long `Crawl-delay`, test layouts with local copies of the photos and run `crawl.mjs` once, in the background.

## Questions for the company

- Is the special offer still valid, and which useful area should be shown for it?
- Is the house shown as "own investment" for sale?
- Is the area of type VI the built or the habitable area?
