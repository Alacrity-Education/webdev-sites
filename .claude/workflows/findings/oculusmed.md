# oculusmed

Official website: https://oculusmed.ro/ (read 22 December 2026, Romanian only).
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
| Utile (side column only) | no page: its note on the YAG laser is in `/chirurgie#laser-yag`, and its articles on preparing for cataract surgery, on how it goes and on a second strabismus operation are linked from `/chirurgie`. The rest is not carried over |

The original menu is flat, so this one is too, with the same order and labels.

## Questions for the clinic

- What are the opening hours of the clinic and of the shop, the legal name and the company details?
- Can the clinic send photos and its logo? `robots.txt` leaves out `/images/` and `/templates/`, so none was opened, linked or copied. The first screen is our own drawing, the name is live text and the colours are ours.
- What are the prices in the optics shop and of strabismus surgery, and which services does the health insurance house cover?
- Which procedures does the clinic do for diabetic retinopathy?
- What is the difference between the lenses "Tecnis Eyhance" (3200 lei) and "Eyhence" (4200 lei)? Both are shown as in the price list, with its date.
- What does the standard consultation include?
- Which news items (VERION, CENTURION, PanOptix) should be shown?

## Choices

- Consultation prices are valid from 1 June 2021, operation prices from 1 February 2026. Both dates are shown, with a request to phone first.

- Length of a cataract operation: 5-10 minutes, up to 20 in complicated cases.
- Only the dated price list is used for prices. Names of the team are kept as the clinic writes them.
- 1995 is the start of the clinic, 2003 the start of surgery and of the company, as on Despre noi.
- `/chirurgie` says the clinic corrects refraction only by replacing the lens, as its article does. No corneal laser is promised anywhere.
- Medical texts are summaries of the clinic's own articles. Nothing was added.

## For the next site

- Seven short menu items and a phone number fit in one bar from 1160 px, so laptops at 1280 px see the whole menu.
- `Eye.tsx` shows a way to do without photos: a drawing whose labels are HTML links placed in percentages over an SVG, so they stay readable on phones.
- Atkinson Hyperlegible Next has ș, ț and clear digits (slashed zero). It suits readers with low vision.
- `Prices.tsx` keeps name and note on the left and the amount on the right, also at 320 px, without a table.
