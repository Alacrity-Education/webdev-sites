# baroulcalarasi

Redesign prototype for Baroul Călărași. Official site: https://www.baroulcalarasi.ro/ , read on 22 December 2026.
Romanian only, like the original.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/`, the name at the left of the bar |
| Baroul Calarasi: Conducere | `/conducere` |
| Hotarari/ decizii UNBR | `/hotarari` (2020–2026; 2016–2019 linked to the official page) |
| Protocol S.A.J. | `/asistenta-judiciara#protocol` |
| Alegeri | `/alegeri` |
| Legislatie | `/hotarari#legislatie` |
| Taxe profesionale | `/taxe-profesionale` |
| Tablou avocati: Definitivi | `/avocati` |
| Stagiari | `/stagiari` |
| Suspendati/ incompatibili | `/suspendati-incompatibili` |
| Pregatire profesionala | `/pregatire-profesionala` |
| Examene | `/examene` (2020–2025 lists; the rest linked) |
| Registrul de asistenta judiciara | `/asistenta-judiciara` |
| Diverse: Noutati | news is on `/anunturi` |
| Anunturi si comunicate | `/anunturi` |
| Cereri tip | `/contact#cereri-tip`, to be filled in by the bar |
| Link-uri utile | `/linkuri-utile` |
| Protectia datelor | `/contact#date`, with the original PDF |
| Casa de asigurari a avocatilor | `/casa-de-asigurari` |
| Contact | `/contact` |
| Caut avocat | external link on `/avocati` and `/linkuri-utile`; the button in the bar opens the bar's own list |

## Sources and choices

- Leadership: from the table published as a picture on the Conducere page.
- Fees: Decision 15 of 8 July 2026 sets the enrolment fees, not the monthly contribution, so the 200 lei from 1 April 2024 stay valid beside it. The monthly wording comes from Decision 2/2024.
- The fee table spells out the cases that the decision names only by letter (d¹ and k).
- The CAA rates are those for 2024, and are labelled so.
- The lawyers' list was read on 22 December 2026. Names keep the published spelling; street and town names got their diacritics. The joint office is listed apart from the persons.
- The page gives the date of the legal aid register and of the list of special curators.
- One form of the address everywhere: str. Flacăra nr. 14, bloc B28, scara 1, etaj 1, ap. 7.
- First names follow the order of the lawyers' list on every page.
- The amount at letter f¹) of the fees decision is left to a call to the secretariat.
- Visitors are addressed with "dumneavoastră".
- The seal is redrawn, simplified, from the letterhead of the decisions. The first screen has a drawing.

## Questions for the bar

Opening hours; how citizens ask for legal aid; request forms; the next exam session and the 2026 results; results of the
2026 assembly; CAA branch leadership; CAA rates for 2025 and 2026; the total monthly amount for trainees?

- In which order should first names be written?
- Is the leadership table of the Conducere page current?
- Which amount applies at letter f¹) of the fees decision?

## For the next site

- Read slowly, one request every 20 seconds, and save every page. 47 of the linked documents were not opened; their addresses are copied from the links on the official pages.
- Bar decisions are scans. Render them and read to the last annex: the fees are there.
- The search on the front page is a plain GET form to `/avocati?nume=`, read by `src/components/site/Register.tsx`. It works on a static host.
