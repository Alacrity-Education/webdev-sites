# oculusmed

Official website: https://oculusmed.ro/ (read 22 December 2026, Romanian only, a plain copyright line in the footer).
An eye clinic with one address, its own operating room and an optics shop. Appointments by phone.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi`, with investigations (`#investigatii`), optics (`#optica`) and team (`#echipa`) |
| Tarife | `/tarife`: consultations, cataract by lens, other operations, each with its own date |
| Chirurgie (five articles) | `/chirurgie`, one section per article, plus YAG laser and the other operations |
| Afectiuni (four articles) | `/afectiuni`, one section per article with a link to the full text |
| Noutati (three items) | `/noutati` |
| Contact | `/contact` |
| Utile (side column only) | no page: its note on the YAG laser is in `/chirurgie#laser-yag`, and its articles on preparing for cataract surgery, on how it goes and on a second strabismus operation are linked from `/chirurgie`. The rest repeats Afectiuni and Chirurgie or is not about the clinic |

The original menu is flat, so this one is too, with the same order and labels.

## Open placeholders

- Opening hours of the clinic and of the shop; legal name and company details.
- Photos and logo: `robots.txt` leaves out `/images/` and `/templates/`, so none was opened, linked or copied. The first screen is our own drawing and the name is live text. The colours are ours.
- Prices in the optics shop, price of strabismus surgery, services covered by the health insurance house.
- Which procedures the clinic does for diabetic retinopathy.
- Diacritics in the names of the team: kept as the clinic writes them.

## Questions for the clinic

- Is Tecnis Eyhance 3200 lei? How does it differ from "Eyhence", 4200 lei? Both are shown as in the price list, with its date.
- What else does the standard consultation include, after the pachymetry?
- What are the opening hours of the clinic and of the shop?
- Which news items (VERION, CENTURION, PanOptix) are current?

## Choices to check

- Consultation prices are valid from 1 June 2021, operation prices from 1 February 2026. Both dates are shown, with a request to phone first.


- Length of a cataract operation: 5-10 minutes, up to 20 in complicated cases.
- Only the dated price list is used for prices.
- 1995 is the start of the clinic, 2003 the start of surgery and of the company, as on Despre noi.
- `/chirurgie` says the clinic corrects refraction only by replacing the lens, as its article does. No corneal laser is promised anywhere.
- Medical texts are summaries of the clinic's own articles. Nothing was added.

## For the next site

- Seven short menu items and a phone number fit in one bar from 1160 px, so laptops at 1280 px see the whole menu.
- `Eye.tsx` shows a way to do without photos: a drawing whose labels are HTML links placed in percentages over an SVG, so they stay readable on phones.
- Atkinson Hyperlegible Next has ș, ț and clear digits (slashed zero). It suits readers with low vision.
- `Prices.tsx` keeps name and note on the left and the amount on the right, also at 320 px, without a table.
