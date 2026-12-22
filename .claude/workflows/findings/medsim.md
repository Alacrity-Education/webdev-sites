# medsim (sister of bioanaliza)

Official website: https://medsim-center.ro/ (read 22 December 2026, Romanian only, no robots.txt, a general copyright line in the footer).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Despre noi: Acreditari, Echipa, Drepturile si obligatiile pacientilor, Linkuri utile | `/acreditari`, `/echipa`, `/drepturile-pacientilor`, `/linkuri-utile` |
| Analize | `/analize` |
| Rezultate | `/rezultate`, which links to the official page with the two login forms |
| Chestionare: Evaluari, Chestionar de satisfactie pacienti | `/chestionare#evaluari`, `#pacienti`; the forms open on the official site |
| Contact | `/contact` (address, hours, map, phones) |
| Cabinete medicale: Despre noi | `/cabinete-medicale`, with occupational medicine |
| Cabinete medicale: Specialitati | `/specialitati` |
| Cabinete medicale: Drepturi, Linkuri utile, Contact, Laborator | the same pages as the laboratory's, same text |
| Footer: Politica Cookies, Politica de confidentialitate | links in the footer |

## Open placeholders

- The accreditation certificate in force. The published one has the expiry date 26 February 2020.
- An e-mail address for patients, sample collection hours, holiday hours.
- Hours for family medicine and geriatrics; prices of tests and consultations.
- Date of the doctors' timetable, and of the contracts with the health insurance houses.

## Choices to check

- "Despre noi" gives SR EN ISO 15189:2007, nr. LM 052/2012; the certificate of 7 May 2019 gives 15189:2013. The certificate is used, and `/acreditari` says so.
- Orthopaedics is published until 20:00, the centre until 19:30. Both are shown as published.
- The building sign also names a psychological testing laboratory for drivers. No page describes it, so it is not listed.
- Tests: 192 of the 194 numbered rows; row 143 is empty and row 194, "Puncție venoasă", is the blood draw, named in the note under the list. "Diverse" (row 157) and the heading "Spermograma" after it are read as swapped: the test is Spermogramă, the group Diverse. The first rows have no heading; "Hematologie și coagulare" is ours. Spelling was corrected, and the word "stabilitate" at the end of row 88 was left out.
- Names of people are as published, without added diacritics.
- Three addresses in "Linkuri utile" were replaced with the ones that open now: RENAR, CJAS Constanța, checking the insured status. The consumer protection site could not be checked by a script.

## New parts, for other sisters

- `hero.image` and `hero.note` in a page: photo beside the title, short lines under the buttons.
- `content/globals/specialties.json` with the blocks `specialties` (timetable with a filter by day) and `offer` (front page: practices and tests side by side).
- `contact.mobile` in `lab.json`: more phone numbers; in texts `{{contact.mobile.0}}`, `{{contact.mobileTel.0}}`.
- The site has its own button colour (`action`, `action-deep` in `theme`).
- The check of 22 December 2026 kept phone numbers, hour ranges and dates on one line (`joined` in `Md.tsx`, `a[href^="tel:"]`); other sisters can copy it.
