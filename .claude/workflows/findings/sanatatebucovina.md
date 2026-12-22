# sanatatebucovina (from the shared laboratory model)

Official website: https://centrulmedicaldorna.ro/ (read 22 December 2026, Romanian only, no robots.txt, a general copyright line in the footer).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Despre noi: Acreditari | `/acreditari`, with links to both PDFs |
| Despre noi: Drepturile si obligatiile pacientilor | `/drepturile-pacientilor`, an extract with a link to the full text |
| Despre noi: Linkuri utile | `/linkuri-utile` |
| Analize | `/analize` |
| Rezultate | `/rezultate`, linking to the official results page |
| Chestionare | `/chestionare` |
| Chestionare: Evaluari, Chestionar de satisfactie pacienti | `/chestionare#evaluari`, `#pacienti`; both open on the official site |
| Contact | `/contact` |
| Footer: Politica de confidentialitate | `/confidentialitate`, a summary with a link to the full text |
| Footer: Politica cookies | external link |

## Open placeholders

- The accreditation certificate in force. The published one expired on 12 February 2022.
- Which tests are covered by the health insurance house now, and the papers needed. The linked national norms are a draft of May 2023.
- When results are ready, and where a patient gets the code.
- Prices are not published; the page says so.
- The consumer protection link (anpc.gov.ro) did not answer from the build machine; open it by hand before a presentation.

## Choices to check

- The links to the county insurance house and the insured-status check follow the pattern of the sister sites and were not opened.
- Names of tests have diacritics added. "HDS COLESTEROL" is written HDL, "FRONTIU" frotiu, "IMUNOLGIE" Imunologie. "Bilirubină totală directă" is one row, as published.
- The hours for taking samples are published without days. The front page says Monday to Friday because the laboratory is closed on Saturday and Sunday.
- The e-mail address is published only on the privacy and cookies pages.
- There is no map button: the official page marks no exact point. Directions go by address.
- No page for preparation, equipment, staff or doctors' questionnaire: nothing is published.
- The logo was redrawn from the header banner. The front page drawing is the flask of the logo with mountains.

## For the next site

- cnas.ro refuses Claude's agents in its robots.txt: link to it, do not read it. Read robots.txt of the "useful links" too before testing them.
- `lab.json` here also has `contact.mobile` and `contact.fax`; `Contact.tsx` shows the week table on the contact page, so there is no separate page for the collection point.
- Ridges that run across the whole first screen: draw them far outside the `viewBox`, with `overflow: visible` on the drawing and `overflow: hidden` on `.hero`.
- `openStatus` in `dates.ts` printed "07:30" while the page writes "7:30": compare the "open now" line with the published hours, in the browser.
- With five menu items the header fits the width of the content, so the logo stands in line with the text.
