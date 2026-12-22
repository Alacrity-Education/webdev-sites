# medicals (sister of bioanaliza)

Official website: https://medical-s.ro/ (read 22 December 2026, Romanian only, no robots.txt, a general copyright line in the footer, no terms page).

## Original menu and where each item went

The original has seven boxes in two side columns.

| Original | Here |
| --- | --- |
| Structura: Organizarea Centrului, Personalul Centrului | `/organizare`, `/personal` |
| Analize de laborator: Lista de analize contractate cu CJAS Hunedoara | `/analize` |
| Analize de laborator: Biochimie, Hematologie | `/analize#biochimie`, `#hematologie` |
| Analize de laborator: Bacteriologie, Micologie, Coagulare, Biotoxicologie, Markeri virali | `/analize#compartimente` |
| Consultații: Endocrinologie, Neurologie, Psihiatrie, Interne, Tarife | sections of `/consultatii` |
| Prezentare: Despre noi | `/despre-noi` |
| Prezentare: Contact/Orar; Utile: Orar de funcționare | `/contact` |
| Prezentare: Tarife (second link) | `/consultatii#tarife` |
| Utile: Chestionar, Rezultate chestionar | cards on `/utile`, open on the official site |
| Consum medicamente | card on `/utile`, opens on the official site |
| Certificări | `/certificari` |
| Utilizatori: Autentificare | left out: nothing says it is meant for patients |

## Dates of the published information

Contact, presentation, structure, certifications: 23 August 2021. Staff: 8 September 2014. Tests: 4 June 2014. Fees and internal medicine: 12 December 2014.
Neurology and psychiatry: 11 July 2012. Endocrinology: 25 June 2011. Questionnaire results: first half of 2024.

## Open placeholders

- Saturday and Sunday hours, sampling hours, how results are collected, preparation rules.
- Current fees and consultation days; cardiology, radiology and functional tests have no hours or fees.
- Current staff list; accreditation certificate in force; tests of the biotoxicology department.
- Test prices are not published; the page says so. No online results service is published, so there is no results page.

## Choices to check

- Internal medicine has a page and fees but is not in the official structure; oncology appears only in the staff list.
- Diacritics were added to test names and to "Lupșe" (written so on the internal medicine page). Other names are as published. "Rheumatoid" became "reumatoid".
- The two group photos are linked from the official header, 715 px wide, shown at their own size, without names or date.
- The logo was redrawn: S traced by hand, letters from Noto Serif. The front drawing "dishes" is new.

## For the next site

- New block `consultations` (short agenda on the front page, cards on its page) with `content/globals/consultations.json`; block `team` for a wide, low photo.
- Contact and hours are one page here, because the original has one; `points` was removed.
- Let the system choose the port for `serve.mjs`: a guessed port answered with a sister site.
