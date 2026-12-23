# ceahlaupark: Parcul Național Ceahlău

Official website: https://www.ceahlaupark.ro (Romanian and English). Read on 22 December 2026.
robots.txt allows the pages used.

## Original menu and where each item went

| Original item | Here (Romanian; every page has an English twin under `/en`) |
| --- | --- |
| Prezentare (front page) | `/` through the logo; the text about the administration is `/prezentare`, first in **Administrație** (the bar would have had eight items) |
| Masivul Ceahlău: Localizare, Cadru natural | `/masivul-ceahlau`, `#localizare`, `#cadru-natural` |
| Biodiversitate: Flora, Lista plante rare, Fauna, Fungi | `/biodiversitate` with one section each; the list of 69 plants can be searched |
| Rezervația Secu | `/rezervatia-secu`, with a link to the full text |
| Legende | `/legende`, twelve texts, five recordings (four in English) |
| Turism: Centrul de vizitare, Trasee turistice, Trasee tematice, Reguli, Hărți, Certificate | One page each, same order. Each of the eight trails has its own page |
| Multimedia: Publicații, Galeria foto, Galeria video, Ilustrații vechi | One page each |
| Administrație: Știri | `/administratie` (team, councils, documents), `/stiri` |
| Fees, at the end of the Administrație page | `/tarife`, in Turism and as the button in the bar |
| Contact | `/contact`; phone and e-mail instead of the message form |
| Top bar: POIM 2014-2020 and its pages, POS Mediu | `/proiecte`; the pages about protected areas became `/arii-protejate`, in Masivul Ceahlău |
| Top bar: CJ Neamț | Footer |
| Top bar: GeoPortal | Not linked |
| Top bar: English | Language link in the bar, to the same page |

## Questions for the administration

- Fees for 2027?
- Public hours of the office; holiday hours and last entry of the Visitor Centre?
- Current state of the trails and any closures; which three trails were approved in January 2026?
- Contact and booking for the huts Dochia and Fântânele?
- Is DJ 155F open to cars between Izvorul Muntelui and Durău?
- Current area of the park: 7742.5 ha or 8396 ha? Both are shown.
- Bus timetable to Durău?
- Institutions of two members of the Scientific Council?
- Which address applies: strada Afinului nr. 9 or strada Principală nr. 295? Both are shown on `/contact`.
- Duruitoarea waterfall: 1247 m is used. Is that right?
- Cabana Dochia: 1760 m is used. Is that right?
- Are the two peaks named on the front page panorama right? They were identified from the park's map and other photographs.

## Choices between official sources

- The seat is in Durău.
- Fees and team: from the Romanian page.
- Trail times and difficulty: from the trail pages. `/omologari` shows those of the 2014 certificates.
- Road numbers are given only where the contact page and the access map agree.
- News lists every notice of 2025 and 2026 in the official archive, read month by month.
- POIM project: period and value from the closing notices of February 2025. Both are shown on `/proiecte`.

## Useful for other sites

- Look at map labels at 1024 and 1440 px as well as on a phone: a trail number covered a place name only on the wider maps, where the smaller names are shown.
- `TrailMap.tsx` is a sketch traced by hand over the official map image, in the units of that image. A coloured grid drawn over enlarged crops made reading the coordinates quick. Names are HTML over the SVG.
- The list and the map highlight each other with CSS `:has()`, without any script.
- The logo was put together from the separate layers of the official slider.
- In the copy of the trail map in `public/images/` a mobile number is covered.
- Two of the published visitor centre photographs show children and are not used.
- Content for two languages: `content/pages` and `content/pages-en`, paired by `id`. The build stops if a twin is missing.
- The Visitor Centre line does not claim "open now" from 20 December to 7 January.
