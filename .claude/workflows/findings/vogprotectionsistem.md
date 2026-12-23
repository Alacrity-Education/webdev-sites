# vogprotectionsistem

Source: https://vogprotectionsistem.ro/ (Romanian only), read on 23 December 2026: the home page (about and services) and the contact page. `robots.txt` allows the pages used. There is no terms page and no copyright notice. The texts have no date.

## Original menu and where each item went

The menu is flat, so it stays flat, in the same order.

| Original | Here |
| --- | --- |
| Home | `/` ("Acasă") |
| Despre noi (section of the home page) | `/despre-noi` |
| Servicii (section of the home page) | `/servicii`, one section for each of the four services |
| Cariere | `/cariere` |
| Contact | `/contact` |

The footer repeats the menu and lists the four services.

## Open placeholders

- Number and validity of the operating licence, list of certificates (`/despre-noi`).
- Open positions, conditions and documents (`/cariere`). The original careers page was not read.

## Choices to confirm with the company

- "Peste 20 de ani" of experience is undated. It appears only on `/despre-noi`; no founding year is given.
- Hours "Luni – Duminica: Non-Stop" are shown as published, with a request to phone before visiting.
- Surveillance, intervention, transport of valuables and escort of persons are named only in the text about the management, as services the company can develop. They are a short section on `/servicii`, not services of their own.
- "SRL" does not appear in the texts read; it comes from the assignment.
- Left out: list of clients, tax and trade register numbers, area served, prices, response time. The company has to supply them.
- Diacritics added. "Clip prezentare" and "Descarca brosura" have no file, so they are left out.

## Pictures

- No photographs: only the logo is shown on the pages read.
- The crest is redrawn from the 175 px logo in the footer (`public/emblema.svg`).
- The first screen is an own drawing, one street with the four services (`src/components/Street.tsx`). The same drawings are used on `/servicii`.

## For the next site

- The code comes from `scorpionsecurity`, with its own first screen, order, colours and font. No text or picture was taken over.
- A small crest: draw the outline, bars and dots by hand, and trace only the figures and letters, each with its own threshold.
- A coloured strip behind grid items that reaches both screen edges: `border-image: linear-gradient(c, c) fill 0 / 0 / 0 100vw` on the first item of the row only. On a later item it covers the text of the earlier ones.
- The phone menu's side padding in `site-menu.css` has `!important`. To line the list up with the page, set `padding-inline: var(--gutter) !important` on `.site-header .sm-list`.
