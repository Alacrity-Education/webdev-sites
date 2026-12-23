# biodim (sister of bioanaliza)

Official website: https://www.biodim.ro/ (read 22 December 2026, Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Despre noi: Acreditari, Colectiv, Aparatura | `/acreditari`, `/colectiv`, `/aparatura` |
| Despre noi: Contacte utile | `/contacte-utile` |
| Despre noi: Drepturile si obligatiile pacientilor | `/drepturile-pacientilor`, the whole text |
| Despre noi: Politica de confidentialitate | `/drepturile-pacientilor#confidentialitate`, a placeholder with a link |
| Analize | `/analize` |
| Rezultate | `/rezultate` |
| Chestionare: Evaluari, Pacienti | `/chestionare#evaluari`, `#pacienti`; the form opens on the official site |
| Contact | `/contact`, with both points, week hours and a link to the official form |

## What differs from the model

- No `/puncte-de-recoltare`, `/pregatire` or `/confidentialitate`: the original has one Contact page, so `/contact` uses the `points` block. `Contact.tsx` and `Preparation.tsx` are removed.
- Every point has its own phone: the front page and the footer then leave out the separate main number.
- `placeholder` takes `id` and `title`; `results` takes a title and then uses h3 in its cards.
- `.cutout` pictures are never shown larger than their file.
- The front page has a green first screen, then points, results, tests, laboratory. The menu is a bar from 1100 px.
- The wordmark was traced from `images/logo.png` on the official site. The typeface is Source Sans 3.

## Questions for the laboratory

- Saturday, Sunday and holiday hours; until when are samples taken; e-mail address?
- Which accreditation certificate is in force?
- Prices, preparation rules, tests covered by the health insurance house?
- When are results ready and how are they collected on paper?
- Privacy policy?

## Choices to check

- Since which year is the laboratory accredited: 2007 or 2009? `/despre-noi` shows both.
- Which address applies: Ciprian Porumbescu nr. 57-59 (used here) or nr. 57? The address str. Joseph Gabriel nr. 22 is shown only as the one on the certificate.
- Is the collection point at Clinica Sf. Maria the one in str. Romulus nr. 62? The two are not equated.
- The official list of tests has 93 lines: 92 tests, plus a collection fee that is mentioned under the list. The five groups are ours, after the certificate's annex; the list says so. "Pylori" follows the annex, and the search also accepts "pilori".
- What do the numbers after five tests (Acid uric seric, Ag HBs, Albumina, Amilazemie, Anti HCV) stand for? The site does not present them as prices.
- Names of people are written as published, without added diacritics.
