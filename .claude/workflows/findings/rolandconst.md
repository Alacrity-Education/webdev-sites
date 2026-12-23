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

The 22 reference galleries are cards on `/referencia-munkalatok`; a card opens all photos of that building. All photos of the originals are there.

## Open placeholders

- Prices, technical content and completion time of the type houses.
- Year, size and client of the reference works.
- Opening hours; founding year, trade register number and tax code.

## Choices to confirm with the company

- The special offer has no date. The page asks visitors to phone first.
- Its rooms add up to 132.21 m²; the published useful area is 128.9 m². Both are shown.
- The house at Bethlenfalva has "borzontfalva" in its address and file names. The visible title is used.
- One gallery is titled "for sale" without a date, so it is shown as "own investment", not as an offer.
- Type VI gives a "habitable" built area, the others a built area. The table says so.

## Notes

- The offer page opens an e-mail with the questions of the company's form, plus the number of the type house. Compare the e-mail with the form again if the form changes. The form itself is linked, not copied.
- Photos are linked. Most are 680 x 510 px, so the first screen shows one at that size beside a red panel, like the company's sign. Only the covers load with a page; the rest load when a card is opened.
- Floor plans of types I to V have Romanian labels; the page explains every word used on them. When a drawing keeps another language, check the list against all drawings, not only the first.
- The logo is redrawn as outlines from Open Sans in the published proportions and colours.
- Captions of the step-by-step photos describe what is visible. They are ours.
- Code started from the `buildeco` branch. New blocks: `Works` (one card per building, photos in a dialog), `Table` (comparison, stacked on phones), `Columns`, `Quote`.
- With a long `Crawl-delay`, test layouts with local copies of the photos and run `crawl.mjs` once, in the background.

## Source notes taken off the pages

The pages now speak only to visitors. The earlier wording, with the source and date of each fact:

- A VI. típusnál a cég a beépített lakható területet adja meg.
- A cég honlapján nincs nyitvatartás. Látogatás előtt kérjük, telefonáljon.
- A cég stabil árat ígér a típusházakra, de az összegek, a műszaki tartalom és a kivitelezési idő nem szerepelnek a honlapján. Kérdezze meg telefonon.
- A felsorolt helyiségek összege 132,21 m², a megadott hasznos felület 128,9 m². A pontos adatot kérdezze meg a cégtől.
- Az alapítás éve, a cégjegyzékszám és az adószám nem szerepel a cég honlapján.
- Az épületek befejezésének éve, mérete és a megrendelők a cég honlapján nem szerepelnek.
