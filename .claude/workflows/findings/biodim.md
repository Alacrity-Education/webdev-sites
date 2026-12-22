# biodim (sister of bioanaliza)

Official website: https://www.biodim.ro/ (read 22 December 2026, Romanian only, no robots.txt, a general copyright line in the footer).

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

## Open placeholders

- Saturday, Sunday and holiday hours; until when samples are taken; e-mail address.
- The accreditation certificate in force. The published one was valid until 5 November 2021.
- Prices, preparation rules, tests covered by the health insurance house.
- When results are ready and how to collect them on paper.
- Privacy policy.

## Choices to check

- Accreditation: the presentation says 2007, the certificate says 23 November 2009. `/despre-noi` shows both.
- Address: the contact page says Ciprian Porumbescu nr. 57-59 (used here), the annex nr. 57, the certificate str. Joseph Gabriel nr. 22 (shown only as the address on the certificate).
- The staff list mentions a collection point at Clinica Sf. Maria. The contact page lists only str. Romulus nr. 62, so the two are not equated.
- The official list of tests has 93 lines: 92 tests, plus a collection fee that is mentioned under the list. The five groups are ours, after the certificate's annex; the list says so. "Pylori" follows the annex, and the search also accepts "pilori".
- In the official list, five tests (Acid uric seric, Ag HBs, Albumina, Amilazemie, Anti HCV) are followed by a bare number without currency, heading or date. The site does not present these numbers as prices.
- Links under "Contacte utile" go to the institutions' current addresses.
- Names of people are written as published, without added diacritics.
