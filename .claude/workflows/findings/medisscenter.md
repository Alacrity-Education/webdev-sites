# medisscenter

Official website: https://medisscenter.ro/ (read 23 December 2026, Romanian only).
Dialysis centre with one address, 14 stations and a nephrology practice.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Centrul de dializa | `/`, with the access document (`#acces`) and contact (`#contact`) |
| Pentru pacienti | group "Pentru pacienți"; its own page is the first link, `/pentru-pacienti` |
| - Pacientul nostru, Drepturi si obligatii, Ingrijire personala, Ingrijirea fistulei, Cateterul venos, Ghid alimentar | one page each under `/pentru-pacienti/`; both parts of the food guide are on one page |
| - Rinichi, Dializa (linked from the texts only) | `/pentru-pacienti/despre-rinichi`, `/pentru-pacienti/despre-dializa` |
| Zona turistica | `/zona-turistica`, shortened, with a link to the full descriptions |
| Legislatie | `/legislatie` |
| Personal | `/personal` |
| Financiar | `/financiar` |

The original shows the patient pages as a column at the left of the text. The patient pages here do the same.

## Open placeholders

- Area covered by the patient transport and how a trip is arranged (home page).
- How a patient of another centre asks for temporary dialysis (Pacientul nostru).
- The table with protein portions that the food guide refers to (Ghid alimentar).

## Choices to check with the centre

- Nephrologists: the first page gives the practice hours under Dr. Sergiu Costin, the staff page lists only Petrariu Ioana. Both are shown on `/personal`.
- 0233 660 610 is "Fax birouri" on the first page, a phone on the staff page and "Tel/Fax" in the documents. Shown as phone and fax.
- The hours have no date, so visitors are asked to phone first. Sunday is not mentioned.
- "Pacientul nostru" cites Order 1718/2004, the legislation page Order 1834/2023. Each is shown where the centre cites it.
- Satisfaction questionnaire: the form headed Mediss Center (B.7.2) is the one linked here.
- The food guide names two medicines for high potassium. The names are left out, with "ask your nephrologist".
- Left out: figures from 2008 on dialysis patients, an undated transplant survival figure, old phone numbers of monasteries and museums, the bank account.
- Financial page: budget 8.942.040 lei for both years, as published; the amounts from September 2026 on are to be added.
- Accreditation is quoted as shown: "unitate aflată în proces de acreditare". It has no date.
- anmcs.gov.ro and anpc.ro refuse automated requests, so those two links were not checked.

## For the next site

- The photo of the building is a GIF. Blurring the colour channels more than the lightness in Lab removes the dots and keeps the edges; the copies are in `public/images/`.
- Logo and emblem are traced from the published JPG files: threshold the thin serif letters separately (80%) from the thick script (62%).
- `Week.tsx` shows alternating treatment days as squares, with the days written out in the label.
- `RenderBlocks.tsx` puts the pages of a menu group beside the text automatically (`getGroup`).
