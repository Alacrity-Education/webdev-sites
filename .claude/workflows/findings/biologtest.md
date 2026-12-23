# biologtest (sister of bioanaliza)

Official website: https://biologtest.ro/ (read 22 December 2026, Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Despre noi: Colectiv, Echipamente, Acreditari, Contacte utile | `/colectiv`, `/echipamente`, `/acreditari`, `/contacte-utile` |
| Despre noi: Drepturile si obligatiile pacientilor | `/drepturile-pacientilor`, with a link to the full text |
| Analize | `/analize` |
| Rezultate | `/rezultate`; the login stays on the official page |
| Parerea dv.: Chestionar pacient, Chestionar medici, Evaluare chestionare | `/parerea-dv#pacienti`, `#medici`, `#evaluare`; forms and statistics open on the official site |
| Contact | `/contact` |
| Footer: Politica de confidentialitate, Politica cookies | links in the footer |

## Questions for the laboratory

- Which RENAR certificate is in force?
- Which decision and contract with the county health insurance house are in force, which tests are reimbursed and which papers are needed?
- Hours for collecting samples and for handing out results; when are results ready?
- Which form of the address is exact?
- Prices and preparation rules?

## Choices to check

- Is the address "bl. IAS, nr. 2, ap. 13" or "bl. IAS 2, parter, ap. 13"? The second is used, and the contact page says so.
- Which hours apply: "zilnic 7:00–21:30" or the public hours 7:00–16:00, closed at weekends and on legal holidays? The public hours are shown; the others are quoted on the contact page.
- `/analize` lists 91 tests; "Testare HIV" is listed once.
- Are the three secretion exams of the certificate's annex done? `/analize` mentions them.
- Is "Hubi Quan Pro" automatic or semiautomatic? Here "semiautomat".
- Names of people are written as published, without added diacritics.
- The rights text was compared with the model's: same text, so the same extract is used.
- The consumer protection website does not answer automated requests; its address is the one the laboratory publishes.

## Different from the model

- A beaker with a plant (`beaker`), after the leaf and glass of the logo, on a table that runs across the screen; light green strip with phones, hours, "open now" and address.
- `contact.mobile`; `points[0].map` is the map embedded on the official contact page and `place` is the same place in Google Maps (`cid` is the second half of the `0x…:0x…` pair in the embed address, in decimal).
- `accreditation.json` has `groups`, one for each document. No separate page for collection points: the hours are on `/contact`.
- A Markdown link with a space in its address is printed as text, so a second phone number needs its `tel:` form without spaces.
- The logo was traced from the header picture. The equipment picture and the two document pictures are linked.
