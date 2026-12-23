# oamrmehedinti: OAMGMAMR Filiala Mehedinți

Source: https://www.oammr-mh.ro/, read on 22 December 2026. Romanian only.
Taken over from `oamrtimis`. Facts of the branch are in `content/globals/filiala.json`, national addresses in `national.json`.

## What changed against the model

- There are no `hours` and `avizHours` blocks. `closure` has `from`, `to`, `resume` and `text`; the band and notes hide on the day public service resumes.
- The blocks for fees, forms and jobs are removed.
- A notice can carry `when`, a period named by the notice, shown instead of its date.
- The front page has a drawing (`public/dunarea.svg`, our own) instead of a photo of the branch. Its water has the colour of the band under it. It is not captioned as a real place.
- No linked or copied photos. The conference poster is linked, not shown.

## Original menu and where each item went

The original is a flat top bar plus a sidebar with the groups Meniu, Legislatie and Stiri.

| Original | Here |
| --- | --- |
| Informatii utile (home) | group „Informații utile”: `/aviz-anual`, `/certificat-de-membru`, `/cotizatie`, `/emc`, `/reatestare` |
| Simpozioane-Conferinte; Ziua Internationala a Asistentului Medical | `/simpozioane`, `#ziua-asistentului` |
| EMC; Acreditare EMC | `/emc`, `#acreditare` |
| Cursuri; Platforma cursuri online | `/cursuri`, `#online` |
| Echivalarea Studiilor Postliceale | `/echivalare-studii` |
| Consiliul Judetean | `/consiliul-judetean` |
| Link-uri | `/linkuri`, the institutions checked on 22.12.2026 |
| Cabinete practica independenta | `/practica-independenta` |
| Certificat de status profesional; PCUe | `/certificat-de-status-profesional`; `/recunoastere-ue` |
| Experti medicali | `/experti-medicali` |
| Noutăți; Stiri la zi | `/noutati` |
| Examen grad principal; Reatestarea profesionala; Program specializări, Ord. 942/2017 | `/grad-principal`; `/reatestare`; `/specializari` |
| Cod de etica, Statut, OUG 144/2008, Codul muncii, Legea 544, Legea 487 | group „Legislație”, external links to the official pages, and `/legislatie` |
| Despre; Istoric; Carte de vizita (same text as Istoric) | `/despre` |
| Contact | `/contact` |

New: `/suspendare-transfer` (OUG 144/2008 on the branch site; transfer from the national procedure on oamr.ro) and `#parafa` on the membership page (Hotărârea 26/2023 in the media library).

## Sources used

- Licence period: headings use the rules (1 October – 24 December); the date of the president's note is shown too.
- Insurance: the categories of Hotărârea 37/2024.
- REVISAL report: the page quotes "valid 30 days" and "issued in the month of the request".
- Resuscitation course: every 5 years (page edited December 2026).
- PCUe: the page shows 90 days for sending the documents and the 120 days of the procedure sheet.
- Phone: 0741 035 971, from Contact (January 2026).
- Address: nr. 5, bl. 4.
- Reattestation: the order theory, then practice, follows Hotărârea 33/2024.
- Reattestation file and length of the practical stage: from the methodology on the branch page (form of January 2022), marked as to be confirmed.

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
- The national fees and sums are shown and marked as such.
- The account on the PCUe page ends in XX and passes the IBAN check and is on `/cotizatie`.

## Questions for the branch

- What are the office hours, and until which date are licence files received?
- Is there a request form for the licence, are e-mail requests accepted, and from which date do they count?
- What are the cabinet fee and the fee of the 2027 exam?
- What is the suspension and withdrawal procedure, and does the branch add anything to the national transfer procedure?
- When are the 2027 exam and specialisations, and where and when were or are the 2026–2027 courses held?
- What is the term of the council, who are its other members, and can the branch send photos?
- How long is a REVISAL report valid, and how many days are there for sending PCUe documents?

## For the next site

- `Cerere-tip.doc` in the 2016 uploads is the request for EU recognition, not for the licence. Open every form before labelling it.
- The WordPress media library (`/index.php?rest_route=/wp/v2/media`) held documents that no page links: lists of papers for EU recognition, the decision about the professional stamp, a conference poster.
- The transfer procedure is on the national site: https://www.oamr.ro/procedura-de-transfer-a-unui-membru/.
- Without `content/media/` files the build works.
