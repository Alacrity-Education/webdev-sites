# biologtest (sister of bioanaliza)

Official website: https://biologtest.ro/ (read 22 December 2026, Romanian only, no robots.txt, a general copyright line in the footer).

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

## Open placeholders

- The RENAR certificate in force. The published one (LM 264) expired on 29 June 2025.
- The decision and contract in force with the county health insurance house (the published decision was valid until 13 December 2024), the list of reimbursed tests and the papers needed.
- Hours for collecting samples and for handing out results; when results are ready.
- The exact form of the address (see below).
- Prices are not published; the page says so. Preparation rules are not published; there is no page for them.

## Choices to check

- Address: "bl. IAS, nr. 2, ap. 13" on the contact page, "bl. IAS 2, parter, ap. 13" on the two documents from 2022. The second is used, and the contact page says so.
- Hours: "Program de lucru: zilnic 7:00–21:30" and "Program de lucru cu publicul: 7:00–16:00", closed at weekends and on legal holidays. The public hours are shown; the others are quoted on the contact page.
- The official list has 92 rows; "Testare HIV" appears twice there and once here, so 91.
- The annex to the certificate names three secretion exams that the list does not have. `/analize` says so instead of adding them.
- "Hubi Quan Pro" is listed officially as "automat semiautomat"; here "semiautomat".
- Names of people are written as published, without added diacritics.
- The rights text was compared with the model's: same text, so the same extract is used.
- Two institutions in "Contacte utile" have new addresses (county insurance house, insured status check). The consumer protection website does not answer automated requests; its address is the one the laboratory publishes.

## Different from the model

- A beaker with a plant (`beaker`), after the leaf and glass of the logo, on a table that runs across the screen; light green strip with phones, hours, "open now" and address.
- `contact.mobile`; `points[0].map` is the map embedded on the official contact page and `place` is the same place in Google Maps (`cid` is the second half of the `0x…:0x…` pair in the embed address, in decimal).
- `accreditation.json` has `groups`, one for each document. No separate page for collection points: the hours are on `/contact`.
- A Markdown link with a space in its address is printed as text, so a second phone number needs its `tel:` form without spaces.
- The logo was traced from the header picture. The equipment picture and the two document pictures are linked.
