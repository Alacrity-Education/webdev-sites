# labirintcom

Source: https://labirintcom.ro/ (Romanian only, no robots.txt, no terms page). Read on 23 December 2026.
The texts carry no date; the latest year in the history is the one after 2007. Pages ask visitors to phone for hours, prices and availability.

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

## Open placeholders

Opening hours (office, service, ITP, mobile fuel station); ITP fees; which truck and car parts are sold; number of trucks today and accepted goods;
phone for fuel, construction and equipment rental (the pages give the administration's number); street of the mobile fuel station.

## Choices and questions for the company

- Trucks: the history gives 28 at the end of 2006, the company page gives 28 from 2003 plus 2 mega. Only the history figure is shown, with its year; the load dimensions of both types are shown without numbers of trucks.
- International transport: 1998 in the history ("intern si extern"), 2001 on the company page. The home page says freight transport since 1998.
- "Anul următor" in the history was worked out as 1999 and 2008.
- Paint shop and ITP share the administration's landline; labelled "Telefon".
- Left out: the road works figures "for the last 6 months" (undated), the split of house costs, the VOC value, certifications named without a document.
- Partner names are copied as written. Is "Anthentic Logistic" correct?

## Photos and look

- 25 linked photos, all small (at most 600 px wide). They are shown near their own size, so no photo fills the first screen: a labyrinth with a truck stands there.
  Header and stock pictures of other brands are not used.
- `public/brand/labirint.svg` was generated: a random maze on an 18 x 13 grid, its real solution drawn in red, and a truck in plan view on the longest straight part.
- The logo was traced from the 279 px copy (enlarged 12 times, red and grey traced apart).
- Red and grey from the logo, Overpass, light footer. Same-trade site looked at: alitrans (structure of components only).

## For the next site

- Long menu groups read well side by side: `grid-auto-flow: column` with `grid-auto-columns: max-content` on `.sm-panel[data-long]`. The panel moves itself inside the screen.
- A generated drawing made from the company's name can replace a first photo when all originals are thumbnails.
- In the phone list, indent the links of a group inside a group: on one level, the item after the group looks like part of it (here fuel under Service).

## Questions for the company

- Which phone number takes orders for fuel, construction work and equipment rental?
- Are the mobile fuel station, the ITP station, construction and equipment rental still running, and which vehicles does the ITP accept?
- Who runs the transport department today? The page gives the numbers only.
