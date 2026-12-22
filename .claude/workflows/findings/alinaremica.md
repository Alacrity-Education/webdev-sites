# alinaremica: Centrul de Îngrijire „Alinare Mică”, Iași

Source: https://hospicealinaremica.ro/, read on 22 December 2026. No robots.txt, no terms page, no notice of a move.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Hospice Alinare mica | Hospice > Hospice „Alinare Mică”, `/hospice` |
| O masa calda | `/o-masa-calda` |
| Donatii, and the button "Doneaza acum" | the highlighted button, `/donatii` |
| Contact | `/contact`; the request form is linked, not copied. What it asks for is on `/primire` |
| Galerie foto | Despre centru > `/galerie-foto`, only photos without residents |
| Centru de imprumut | `/centru-de-imprumut` |
| Parteneri | Despre centru > `/parteneri` |
| Raport Anual | Despre centru > `/raport-anual` (2019) |
| Campania 2% | section `#impozit` on `/donatii`, as an ended campaign |
| Politica Cookie, ANPC, Facebook | footer, external |

New page: `/primire` (who is admitted and how), put together from the hospice page, the request form, the donations page and the 2019 report.

## Placeholders the centre has to fill in

- Hospice: monthly fee and what it includes, current number of places, current accreditation, papers needed, waiting list, length of stay.
- Visiting hours, phone hours, contact person for families.
- Meal programme: how to apply, area covered, delivery time.
- Loans: duration, deposit or fee, papers.
- Donations: whether form 230 is still accepted, with rate and deadline, contact for sponsors.
- Annual reports after 2019, financial statements.
- Photos of the rooms without residents, or with their written consent.

## Differences between official pages

- Beneficiaries: 19 on the hospice page (undated), a monthly average of 20 in the 2019 report. The dated figure is used and both are named on `/hospice`.
- Who is admitted: the home page says terminal phases, the hospice page adds recovery phases. Said on `/primire`.
- 2% campaign: 2012 income on one page, 2014 income on another. Both have ended.

## For the next site

- The tax code was not on any page, but inside the pre-filled 230 and 200 forms linked from the donation pages (`pdftotext -layout`). Open linked forms before calling a tax code missing.
- People on a balcony are easy to miss in a photo of a building: enlarge every photo three times before using it. Here that part is blurred in our copy.
- A gallery that shows patients should not be linked either; say in the report that it was left out.
- A partner organisation's site can show whether a small centre is still active when its own pages are old.
- `Commissioner` has ș, ț and lining figures, and reads well in an IBAN.
