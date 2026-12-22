# oamrsatumare: OAMGMAMR Filiala Satu Mare

Source: https://www.oamrsm.ro/ (opens as https://oamrsm.ro/), read on 22 December 2026. `robots.txt` allows everything.
No terms page; the footer has a plain copyright line. Romanian only.

Sister site of `oamrtimis`. Facts of the branch are in `content/globals/filiala.json`; national sums are in `norme.json`; there is no `national.json` here.
Changed from the model: several services with their own hours and source (`hours` is a list), a note for days without an
announced schedule (`unconfirmed`), a `people` block with portraits, a photograph across the front page, navy with red as accent.
Removed: the blocks for dues, jobs, archive and gallery.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prezentare; Despre Noi | `/despre-noi` |
| Structura organizatorică | `/structura-organizatorica`, with the councillors listed on the original Contact page |
| Legislație: Statut, Legislația națională, Hotărâri, Legislație abrogată, Legislație europeană | sections of `/legislatie`; the full text of the Statut page is an external link |
| Exercitarea profesiei: Ce înseamnă să fii membru | `/ce-inseamna-sa-fii-membru` |
| Certificatul de membru | `/certificat-de-membru`, with the list from the request form and the oath |
| Avizul anual | `/aviz-anual`, written from the notice of 19.10.2026, and the highlighted button |
| Reatestare profesională; Tematica; Documentația necesară | `/reatestare` and its sections, written from Hotărârea 44/2023 |
| Utile: Regulament de împrumut | `/regulament-de-imprumut` |
| Știați că | external link |
| Evenimente; Noutăți; Simpozioane (side list) | `/noutati`, `/noutati#evenimente` |
| Evidență credite | `/educatie-medicala-continua#credite` |
| Contact | `/contact` |
| Side list "Educație medicală continuă": norme de acreditare, oferta de cursuri | the group Educație continuă; the course table of 2013 was left out |
| Adrese utile (home page) | `/adrese-utile`, the addresses that opened on 22.12.2026 |

New pages, from notices and forms: `/cotizatie`, `/grad-principal`, `/recunoastere-calificari`, `/parafa`, `/transfer-suspendare`, `/formulare`.

## Where official pages differ

- Hours, Monday to Thursday: 10–15:30 for the public (home page), 9–15 for licence documents (19.10.2026), 10–16 for exam certificates (26.10.2026). All three are shown with their source.
- Reattestation: the page of 11.03.2026 says an interruption of more than 5 years, the methodology it links to says more than 4. Both are quoted.
- Reattestation documents: the list of the 2023 methodology is used, not the one of 2013.
- Licence 2027: one heading of the notice names 2026. The text and the rest of the notice are for 2027.

- Volunteers: the list for the 2027 licence is short; the notice of 13.09.2024 adds where volunteering is allowed and that the contract is registered at the office. Both are on `/aviz-anual#voluntar`.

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
- The branch notice of 19.10.2026 still puts laboratories at 4000 euro, as in the decision of 2023. Said on `/aviz-anual`.
- The account ending in XX passes the IBAN check, so XX belongs to it and is not a mask.

## Open placeholders

- Schedule between Christmas and Epiphany.
- E-mail for scanned licence documents; minimum number of credits for 2027; where members see their credits.
- Transfer, suspension, withdrawal, duplicate and professional status certificate: procedure and forms.
- Recognition: list of documents, duration.
- Exam session 2027; course calendar 2027; upcoming events; term of the council.

## For the next site

- The minimum insured sums, the methodology of 2023 and the decision on the professional stamp (parafa) are national texts; other branches may publish the same files.
- A linked PDF can be a scan without text: look at the pages before writing about them.
- WordPress keeps smaller copies of a photo. `smaller` in the media file lists them for `srcset`.
