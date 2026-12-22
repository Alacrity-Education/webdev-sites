# carpgalati: Casa de Ajutor Reciproc a Pensionarilor Galați

Source: http://carpgalati.ro/, all 22 pages read on 22 December 2026. `robots.txt` has no restrictions. No terms page; the footer has a plain copyright line. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| ACASA | `/`, through the logo |
| DESPRE NOI (statute extract) | `/despre-noi`: summary, link to the full extract |
| Scurtă istorie; Activitatea de management; Federația națională OMENiA | `/scurta-istorie`, `/activitatea-de-management`, `/federatia-omenia` |
| INSCRIERI: Prevederi statutare; Taxa de inscriere | `/inscriere`, `/taxa-de-inscriere` |
| Imprumuturi (own page: guarantors) | `/imprumuturi` |
| Prevederi statutare; Regulament; Acte necesare | `/imprumuturi-prevederi-statutare`, `/regulament-imprumuturi`, `/acte-necesare-imprumut` |
| Servicii: Facilitati | `/facilitati` |
| Cabinete medicale: Regulament; Fizioterapie; Medicina generala si stomatologie | `/cabinete-medicale`, `/fizioterapie`, `/medicina-generala-si-stomatologie` (posters published as text) |
| Ajutoare: prevederi statutare; Acte necesare | `/ajutoare`, `/acte-ajutor-de-deces` |
| Diverse | `/diverse`; joined with „Evenimente” in one group, to stay at seven items |
| Evenimente: Ziua femeii; Activitati culturale 2025; D'ale lui Caragiale | three sections of `/evenimente` |
| Contact | `/contact`, with the bank account from the home page and the 13 branches from the statute |

## Where official pages differ

- E-mail: `office@` on Contact, a Yahoo address in the statute. `office@` is used.
- Work point: str. Tecuci nr. 3 on four pages, str. Traian in the elections notice. Tecuci is used.
- Loan term: 24 rates in the regulation, „18-24” in the statute. Both are said on the page about the statute.
- Guarantors: one may be an employee, but the same page also admits only pensioners. Marked on `/imprumuturi`.
- Death aid: notarial declaration in the list of documents, written declaration before the president in the statute. Marked.
- Joining: one page also names unemployment aid, article 6 does not. Marked.
- Medical cabinets: only for members in the regulation, prices for others in the list. Marked.
- Book club, 14.02.2025: 10:00 on the poster, 10:30 in the programme. Both are given.

- The page „Diverse” also links to a page on ies.org.ro that answers 404 (22.12.2026). It was left out.
- The timetable posters carry no date. January 2025 comes from the name of the scanned file.

## Open placeholders

- Hours from 24 December 2026 to 7 January 2027 (`special.periods` in `content/globals/casa.json`).
- Addresses, hours and phones of the 13 branches; building of room 9 and of counter 9.
- Death-aid amounts; amounts and documents for the other kinds of aid.
- DAE, cost of loan forms, date of the loan regulation; date of the service prices.
- Contribution for 2027; fee for a duplicate card; forms to download; privacy policy.
- Election result and names of the board; cultural programme for 2027.

## For the next site

- `content/globals/casa.json` holds phone, hours, offices and account; pages use `{{contact.phone}}`.
- Every page has `sources`, drawn as one line with the official pages and the day they were read.
- There is no photo of the building or of activities. The first screen has a drawing of the book and hourglass from the emblem (`public/desen-carte-clepsidra.svg`).
- Body text is 20 px. The red line with phone and hours stays above the header on every page, so the menu needs no button.
- Spans with `white-space: nowrap` need the space between them outside the span, or an IBAN does not wrap on a phone.
- A shell command that waits for input looks like a slow build: add `</dev/null`.
