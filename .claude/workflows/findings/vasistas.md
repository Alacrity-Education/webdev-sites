# vasistas

Source: https://vasistas.ro/ (Romanian only).
Photos in `/images` and `/img` are to be supplied by the company (`robots.txt` closes those folders).
Photos used here come from `/foto`, which is open. "Alte tipuri de construcții" is a text section.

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

## Questions for the company

- What are the opening hours, e-mail address and postal code (`/contact`)?
- What are the year, place, area and client of each work (`/portofoliu`)?
- Which equipment and suppliers does the company have today (`/dotari`)?
- How many employees does the company have today, in total and by trade? It is a placeholder.
- Which certificates are in force today?
- Is 0348 430 170 the number for customers? It is used everywhere.
- Should turnover be shown, and for which year?
- Are "Arad" and "Holcim", both sorting stations, one work or two?

## Choices to confirm with the company

- ISO 9001:2001 and ISO 14001:2005 are shown with their year, 2007.
- "Arad" and "Holcim" are listed apart.
- Logo redrawn as SVG from the sign on the headquarters.

## For the next site

- When there is no logo file, look for a sign in the photos of the building. A shear in `sharp` (`affine([[1,0],[k,1]])`) levels it well enough to redraw it.
- `robots.txt` can close only the picture folders. Check the folder of each photo, not only the pages.
- Photos of 240 px work as a grid of four at their own size, under one large photo.
