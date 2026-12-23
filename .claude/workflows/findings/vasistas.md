# vasistas

Source: https://vasistas.ro/ (Romanian only), read on 22 December 2026. The footer has a plain copyright line, 2009; no terms page.
`robots.txt` closes `/images` and `/img` to every robot, so nothing from those folders was opened, copied or linked.
Photos used here come from `/foto`, which is open. "Alte tipuri de construcții" has text only.

## Original menu and where each item went

A flat menu of five items, so this site has no dropdowns either. Same order and labels.

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Dotări | `/dotari` (suppliers at `#furnizori`) |
| Portofoliu | `/portofoliu`; the photo galleries of the works stay on the official page, linked from here |
| Despre noi | `/despre-noi` |
| Contact | `/contact`; the contact form stays on the official page, linked from here |

"Construcții vile" and "Alte tipuri de construcții" from the original front page are sections of the front page here too.

## Open placeholders

- Opening hours, e-mail address, postal code (`/contact`).
- Year, place, area and client of each work (`/portofoliu`).
- Today's equipment and suppliers (`/dotari`).
- Today's number of employees, and certificates in force (`/despre-noi`).

## Choices to confirm with the company

- Phone 0348 430 170, taken from the contact page; the front page gives another number. `/contact` says so.
- Street address: only on the front page and on "Despre noi", not on the contact page.
- 106 employees in total, while the trades listed add up to 64: both are on the page, marked for confirmation.
- ISO 9001:2001 and ISO 14001:2005: certified in 2007, not presented as current.
- Turnover is left out: the original gives it without a year.
- "Arad" and "Holcim" are both sorting stations; nothing says whether they are one work, so they are listed apart.
- Logo redrawn as SVG from the sign on the headquarters.

## For the next site

- When there is no logo file, look for a sign in the photos of the building. A shear in `sharp` (`affine([[1,0],[k,1]])`) levels it well enough to redraw it.
- `robots.txt` can close only the picture folders. Check the folder of each photo, not only the pages.
- Photos of 240 px work as a grid of four at their own size, under one large photo.
