# oamrbrasov: OAMGMAMR Filiala Brașov

Source: https://www.oammrbv.ro/, read on 22 December 2026. `robots.txt` allows everything. The terms page covers data and
cookies only; the footer has a plain copyright line. Romanian only. Sister of `oamrtimis`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă, box „Important!” | `/`: tasks, valid notices, hours |
| Anunțuri | `/anunturi`: a selection of June–December 2026, plus the notice of 27.02.2026 that still applies; the rest by one link |
| Cursuri; Conferințe; Cursuri pentru pregătirea infirmierelor | `/cursuri`, `#conferinte`, `#infirmiere` |
| Examen de grad principal | `/grad-principal` |
| Ce înseamnă să fii membru?; Autorizarea exercitării profesiei | same names |
| Obținere certificat de membru | `/certificat-de-membru`, from the page and the 2020 notice; oath and certificate for job contests on the same page |
| Obținere aviz anual | `/aviz-anual`, from the notice of 1.10.2026 |
| Suspendarea calității de membru | `/suspendarea-calitatii-de-membru`, from the 2017 procedure |
| Legislație, „De importanță” | external links in the menu, `/legislatie` by subject |
| Reglementări naționale | `/legislatie#nationale`: 85 acts in an expandable list |
| Reglementări interne, internaționale, alte reglementări | left out: no acts under these headings |
| Contact; Structură organizatorică; Istoric | same names |
| Consiliul Național; Adunarea generală națională; Filiale | external links (long national lists) |
| Vocea profesiei (home, left column) | menu group and `/vocea-profesiei` |
| Cursuri online, platforma națională | link under Anunțuri |
| TOS pages, Facebook, Twitter | links in the footer; Google+ left out, the service is closed |

New pages, for questions members have: `/cotizatie`, `/transfer`, `/formulare`, `/duplicat-certificat`,
`/certificat-de-status-profesional`, `/recunoastere-calificari`, `/reatestare`. All written from acts on the branch's website.

## Where official pages differ, and what is used

- Address and e-mail: the national list of branches has an older address; Contact and the 2027 notice are used.
- Insurance: the 2027 notice, with 20 000 euro for independent work, instead of the general page.
- Volunteers: the notice asks for insurance during the contract, the national procedure for the calendar year. Both shown.
- Dues and fees: Hotărârea 31/2017 was changed by 34/2018 (120 lei a year or 10 lei a month instead of 1% of the minimum wage) and by
  21/2019 (no fee for the duplicate or for the courses for infirmiere). The notices agree with the changed text, which is used.
- Courses: the branch's own Hotărârea 7/2019 (free for the minimum of 30 credits) and Hotărârea 30/2019 (at most 50 lei).
- Recognition in the EU: the published methodology lacks the changes of 32/2022 (no notarised copies) and 3/2024. Suspension: 4/2024.
- Suspension: the 2017 procedure is used; the general page has another start date and term. Said on the page.
- REGES in the notice, REVISAL on the form. Said on the page.
- Reattestation: Hotărârea 44/2023 as amended in 2024 and 2025.
- Holiday hours: two ranges in the notice lack the first day („01.2027 – 03.01.2027”); read as 1–3 and 6–7 January.
  Tuesday 5 January is 11–15 there, unlike other Tuesdays; kept.
- Three mobile numbers appear only in the 2020 notice, not on Contact; left out.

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
- This branch prints 10 lei a month for child-care leave (the same as 120 lei a year) and 10 lei for the month of joining.

## Open placeholders

E-mails sent on free days; duration of the membership certificate and when originals are shown; request form and duration for
the duplicate; request form and account for the status certificate; account for the certificate of conformity; transfer file; accounts for the
other fees; reattestation committee and places; exam 2027; courses 2027; term of the council; date of the building and number of members.

## For the next site

- `src/site/Office.tsx` here handles hours that differ by day and a holiday period with its own hours per day
  (`hours.special.periods`, each with an optional `note`). The model assumes the same hours every open day.
- New blocks: `facts` and `check`. Removed: `jobs`, `archive`, `avizHours`, `closure`.
- Many acts are page pictures: `hotarare-nr-<nr><date>1.png`. Look at them; later acts change earlier ones.
- The forms for suspension are inside the acts (annexes of the procedure), not on the menu pages.
- Read the notices back to the start of the year: a rule announced in February (documents for recognition in the EU, online through PCUe) still
  applies and is not in the national methodology.
- These acts are national: check the same amendments on every sister site, including the model.
