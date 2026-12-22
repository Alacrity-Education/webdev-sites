# oamrmures: OAMGMAMR Filiala Mureș

Source: https://oammr-mures.ro/, read on 22 December 2026. `robots.txt` closes only `/wp-admin/`.
No terms page; the footer has a plain copyright line. Romanian only. Sister site of `oamrtimis`: same structure, own facts, colours and drawing.

## Original menu and where each item went

The original menu is flat, with seven items. The labels and the order are kept.

| Original | Here |
| --- | --- |
| IMPORTANT! (the home page: notices and buttons) | „Important!”, the one dropdown: `/` and the pages behind the home page's buttons and notices |
| Despre Noi | `/despre-noi` |
| Legislație | `/legislatie`, grouped by subject, older acts apart |
| Arhivă | `/arhiva`: valid notices, past ones from 2026, jobs; the full archive is an external link |
| Educație profesională continuă | `/educatie-profesionala-continua` |
| Reatestare profesională | `/reatestare-profesionala`; all results and old tests are an external link |
| Contact | `/contact` |
| Button „Formulare tip” | `/formulare-tip`; the form for the 2026 licence is left out |
| Button „Recunoașterea calificărilor” | `/recunoasterea-calificarilor`; the list of file numbers is an external link |

New pages, written from notices, forms and decisions: `/aviz-anual`, `/cotizatie`, `/certificat-de-membru`, `/duplicat-certificat`,
`/suspendare-renuntare`, `/transfer`, `/certificat-de-status-profesional`, `/adeverinte`, `/grad-principal`.

## Where official pages differ

- Hours: the page header has 7–14:30, the contact page 7–15 with documents received until 14:30. The contact page is used.
- Fees: Hotărârea 32/2016 is still cited on the recognition page; Hotărârea 31/2017, art. 9, repeals it (and 19/2015), with the same sum. Both are listed under older acts.
- Insurance: the legislation page lists Hotărârea 5/2018; the notice of 26.02.2025 publishes Hotărârea 37/2024, which is used. It also has the sum for independent practice.
- Dues and fees: Hotărârea 31/2017 was changed by 34/2018 (120 lei a year instead of 1% of the minimum wage) and by 21/2019 (no fee for the duplicate or for the courses for infirmiere). The Mureș site publishes only the 2017 text; the later two are linked from the Brașov branch. The notice of 30.09.2025 agrees with them, and adds a minimum of 10 lei a month for employees.
- 24 December 2026: the reattestation page receives appeals from 7 to 12; there is no general notice for that day.

## National sums: `content/globals/norme.json`

Dues, fees, the exam fee and the insured sums set by the Order. The file is identical on all branch sites (compare with `md5sum`); change it
everywhere or nowhere. Pages use `{{norme.sums.join}}`, `{{norme.text.courses}}` and the block `national` (`table`: `dues`, `fees`, `insurance`;
`branch`: a sentence on what this branch itself prints). Read on 22.12.2026, with no later change in the list of decisions on oamr.ro:

- 31/2017, changed by 34/2018 (dues; removes art. 8 f), 21/2019 (no fee for duplicates and for the courses for infirmiere), 25/2020 (new art. 8^1).
- Recognition has two directions. A title from another EU/EEA/Swiss state used in Romania: 100 lei to the national Order (25/2020, which
  repeals 40/2018). A Romanian title used abroad: certificate of conformity, 100 lei to the branch (31/2017, art. 8 e).
- European professional card: 200 lei to the national Order (25/2020), only after the Order asks for payment.
- Courses: free since 2020, at most 50 lei in the exceptions of 30/2019. Exam 2026: 150 lei to the branch, national notice of 30.06.2026.
- Insurance: 37/2024 replaces 20/2023. Laboratories of units with beds are in the 10 000 euro group; independent laboratories are not named.
- This branch prints a minimum of 10 lei a month for employees (notice of 30.09.2025); the national decision has none. Said on `/cotizatie`.

## Open placeholders

- Office hours from 24 December 2026 to 7 January 2027.
- Licence 2027: whether files are still received after 17 December 2026, when licences can be collected, whether the REGES extract applies to those who are not employees.
- Transfer: documents, fee, duration, arriving members.
- Duration for the membership, duplicate and status certificates and for the competition and stamp certificates; fee for a duplicate course diploma.
- Exam 2027: dates, fee, topics. Courses 2027 with attendance. Next reattestation date. Current term of the council.

## For the next site

- Read the archive of notices for newer decisions before using the ones on the legislation page.
- `special.periods` can carry `text` and `ask: true`: days for which nothing was announced. The site then asks visitors to call and never promises the usual hours.
- The second hours list is now `documentHours` (when documents are received). Set `limit` on a `notices` block for the home page.
- The only photo of the building is 486×103 px, so the first screen has a drawing made after it (`public/sediu-desen.svg`).
