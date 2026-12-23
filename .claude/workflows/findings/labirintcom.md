# labirintcom

Source: https://labirintcom.ro/ (Romanian only). Read on 23 December 2026.
Pages ask visitors to phone for hours, prices and availability.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Companie: Istoric, Companie, Parteneri, Mediu & Calitate | `/companie`, one section each |
| Subdivizii > Transport | `/transport` |
| Subdivizii > Service: Vopsitorie, Mecanica, ITP | `/service`, one section each |
| Subdivizii > Distributie combustibil | `/distributie-combustibil` |
| Subdivizii > Constructii: Civile, Industriale, Drumuri si poduri, Materiale, Utilaje | `/constructii`, one section each |
| Acces Clienti | link to the login on the official site |
| Cariere: Echipa Labirint, Dezvoltare profesionala, Locuri disponibile | `/cariere`, one section each |
| Precomanda | `/precomanda` (the button in the bar): the list of data asked for, a link to the official form, a ready e-mail, phones |
| Contact | `/contact` |

## Choices

- Trucks: the figure from the history is shown, with its year; the load dimensions of both types are shown without numbers of trucks.
- The home page says freight transport since 1998.
- "Anul următor" in the history was worked out as 1999 and 2008.
- The paint shop and ITP numbers are labelled "Telefon".
- Not used: the road works figures, the split of house costs, the VOC value, the names of certifications.
- Partner names are copied as written.

## Photos and look

- 25 linked photos, up to 600 px wide, shown near their own size. A labyrinth with a truck stands on the first screen.
  Header and stock pictures of other brands are not used.
- `public/brand/labirint.svg` was generated: a random maze on an 18 x 13 grid, its real solution drawn in red, and a truck in plan view on the longest straight part.
- The logo was traced from the 279 px copy (enlarged 12 times, red and grey traced apart).
- Red and grey from the logo, Overpass, light footer. Same-trade site looked at: alitrans (structure of components only).

## For the next site

- Long menu groups read well side by side: `grid-auto-flow: column` with `grid-auto-columns: max-content` on `.sm-panel[data-long]`. The panel moves itself inside the screen.
- A generated drawing made from the company's name can replace a first photo when the originals are small.
- In the phone list, indent the links of a group inside a group: on one level, the item after the group looks like part of it (here fuel under Service).

## Questions for the company

- Which phone number takes orders for fuel, construction work and equipment rental?
- Are the mobile fuel station, the ITP station, construction and equipment rental offered now, and which vehicles does the ITP accept?
- Who runs the transport department?
- What are the opening hours (office, service, ITP, mobile fuel station) and the ITP fees?
- Which truck and car parts are sold? How many trucks are there, and which goods are accepted?
- On which street is the mobile fuel station?
- In which year did international transport start?
- How is "Anthentic Logistic" spelled?
