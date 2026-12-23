# medisscenter

Source: https://medisscenter.ro/. Romanian only.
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

## Questions for the firm

- Which area does the patient transport cover, how is a trip arranged, and with which vehicles?
- How does a patient of another centre ask for temporary dialysis?
- Can you send the table with protein portions for the food guide?
- Which nephrologists consult, and on which days and hours?
- Is 0233 660 610 a phone, a fax or both?
- What is the current status of the accreditation?
- Which order do you follow for access to treatment?

## Choices

- Transport: the home page says that it is included and to ask by phone how it is done. The rights page gives the full right in the centre's own words.
- Both doctors are shown on `/personal`.
- The number of the order is not given for access to treatment.
- The food guide asks patients to check medicines for high potassium with their nephrologist.
- The satisfaction form B.7.2 is the one linked.
- Financial page: the amounts from September 2026 on are to be added.
- Hours are shown with a request to phone first.
- anmcs.gov.ro and anpc.ro are linked but were not opened by our tools.

## For the next site

- For a photo saved as GIF, blur the colour channels more than the lightness in Lab: the edges stay sharp. The copies are in `public/images/`.
- Logo and emblem are traced from the published JPG files: threshold the thin serif letters separately (80%) from the thick script (62%).
- `Week.tsx` shows alternating treatment days as squares, with the days written out in the label.
- `RenderBlocks.tsx` puts the pages of a menu group beside the text automatically (`getGroup`).
