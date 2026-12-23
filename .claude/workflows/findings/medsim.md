# medsim (sister of bioanaliza)

Official website: https://medsim-center.ro/ (read 22 December 2026, Romanian only).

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

## Questions for the centre

- Which accreditation certificate is in force?
- What are the e-mail address for patients, the sample collection hours and the holiday hours?
- What are the hours for family medicine and geriatrics, and the prices of tests and consultations?
- Which doctors' timetable and which contracts with the health insurance houses are in force?
- Until what time is orthopaedics open?
- Does the centre have a psychological testing laboratory for drivers?

## Choices

- Accreditation: the certificate of 7 May 2019 (15189:2013) is used.
- Tests: 192 entries; "Puncție venoasă", the blood draw, is named in the note under the list. Spermogramă is listed in the group Diverse; the heading "Hematologie și coagulare" of the first rows is ours.
- Names of people are as published.
- Check the link to the consumer protection site by hand.

## New parts, for other sisters

- `hero.image` and `hero.note` in a page: photo beside the title, short lines under the buttons.
- `content/globals/specialties.json` with the blocks `specialties` (timetable with a filter by day) and `offer` (front page: practices and tests side by side).
- `contact.mobile` in `lab.json`: more phone numbers; in texts `{{contact.mobile.0}}`, `{{contact.mobileTel.0}}`.
- The site has its own button colour (`action`, `action-deep` in `theme`).
- The check of 22 December 2026 kept phone numbers, hour ranges and dates on one line (`joined` in `Md.tsx`, `a[href^="tel:"]`); other sisters can copy it.
