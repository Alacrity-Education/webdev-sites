# vogprotectionsistem

Source: vogprotectionsistem.ro. Romanian only.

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

## Questions for the company

- Number and validity of the operating licence, list of certificates (`/despre-noi`)?
- Open positions, conditions and documents (`/cariere`)?
- Tax and trade register numbers, list of clients, area served, response time?
- A presentation film or a brochure to link?

## Choices

- "Peste 20 de ani" of experience stands on `/despre-noi`.
- Hours "Luni – Duminica: Non-Stop" are shown with a request to phone before visiting.
- Surveillance, intervention, transport of valuables and escort of persons are a short section on `/servicii`, as services the company can develop.

## Pictures

- No photographs.
- The crest is redrawn from the logo (`public/emblema.svg`).
- The first screen is an own drawing, one street with the four services (`src/components/Street.tsx`). The same drawings are used on `/servicii`.

## For the next site

- The code comes from `scorpionsecurity`, with its own first screen, order, colours and font. No text or picture was taken over.
- A small crest: draw the outline, bars and dots by hand, and trace only the figures and letters, each with its own threshold.
- A coloured strip behind grid items that reaches both screen edges: `border-image: linear-gradient(c, c) fill 0 / 0 / 0 100vw` on the first item of the row only. On a later item it covers the text of the earlier ones.
- The phone menu's side padding in `site-menu.css` has `!important`. To line the list up with the page, set `padding-inline: var(--gutter) !important` on `.site-header .sm-list`.
