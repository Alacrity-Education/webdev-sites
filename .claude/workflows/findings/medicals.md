# medicals (sister of bioanaliza)

Official website: https://medical-s.ro/ (read 22 December 2026, Romanian only).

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
| Utilizatori: Autentificare | left out |

## Questions for the centre

- What are the Saturday and Sunday hours and the sampling hours, how are results collected, and which preparation rules apply?
- Which fees, consultation days and hours apply, including cardiology, radiology and functional tests?
- Who is on the staff, which accreditation certificate is in force, and which tests does the biotoxicology department do?
- What are the test prices, and is there an online results service?
- Does the centre offer internal medicine and oncology consultations?

## Choices

- The two group photos are linked from the official header, 715 px wide, shown at their own size, without names.
- The logo was redrawn: S traced by hand, letters from Noto Serif. The front drawing "dishes" is new.

## For the next site

- New block `consultations` (short agenda on the front page, cards on its page) with `content/globals/consultations.json`; block `team` for a wide, low photo.
- Contact and hours are one page here, because the original has one; `points` was removed.
- Let the system choose the port for `serve.mjs`: a guessed port answered with a sister site.
