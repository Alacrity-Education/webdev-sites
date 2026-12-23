# oamrmures: OAMGMAMR Filiala Mureș

Source: https://oammr-mures.ro/, read on 22 December 2026. `robots.txt` allows the pages used.
Romanian only. Sister site of `oamrtimis`: same structure, own facts, colours and drawing.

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

## Sources used

- Hours: the contact page (7–15, documents received until 14:30).
- Fees: Hotărârea 31/2017; Hotărârea 32/2016 and 19/2015 are listed under older acts.
- Insurance: Hotărârea 37/2024, from the notice of 26.02.2025. It also has the sum for independent practice.
- Dues and fees: Hotărârea 31/2017 as changed by 34/2018 (120 lei a year) and 21/2019 (no fee for the duplicate or for the courses for infirmiere), the later two linked from the Brașov branch. The notice of 30.09.2025 adds a minimum of 10 lei a month for employees.
- 24 December 2026: appeals are received from 7 to 12 (reattestation page).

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
- The minimum of 10 lei a month for employees comes from the branch's notice of 30.09.2025; `/cotizatie` says so.

## Questions for the branch

- What are the office hours from 24 December 2026 to 7 January 2027?
- Licence 2027: are files received after 17 December 2026, when can licences be collected, and does the REGES extract apply to those who are not employees?
- Transfer: which documents, fee and duration, and what about arriving members?
- How long do the membership, duplicate and status certificates and the competition and stamp certificates take, and what is the fee for a duplicate course diploma?
- Exam 2027: dates, fee, topics? Which courses with attendance are held in 2027, when is the next reattestation, and what is the term of the council?

## For the next site

- Read the archive of notices too, besides the legislation page: decisions are also there.
- `special.periods` can carry `text` and `ask: true`: days with unknown hours. The site then asks visitors to call and never promises the usual hours.
- The second hours list is now `documentHours` (when documents are received). Set `limit` on a `notices` block for the home page.
- The photo of the building is 486×103 px, so the first screen has a drawing made after it (`public/sediu-desen.svg`).
