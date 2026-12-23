# selectdoorscastilio

Redesign proposal for SELECT DOORS CASTILIO SRL, Voluntari (Ilfov): importer and distributor of Kastilio metal and interior doors.
Source: https://selectdoorscastilio.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Produse, with a side list on the product pages | `/produse`; the menu group has the side list as two columns of links |
| Usi Metalice, 12 ranges | `/produse/usi-metalice`, a section each, in the original order |
| Usi de interior, 6 ranges | `/produse/usi-de-interior`, a section each. Question: which models with stained glass are there? |
| Accesorii Usi (no products on the original) | `/produse#accesorii`, with the sales phones |
| Informatii utile, two articles | menu group: `/informatii-utile/instructiuni-de-montaj`, `/informatii-utile/instructiuni-de-utilizare` |
| Distribuitori | `/distribuitori`, with a county picker |
| Contact | `/contact`; the form is linked, not copied |
| Termeni, Confidentialitate, Cookie | footer links to the official pages |

## To be supplied by the firm

- logo as a file (the name is set in type here) and the photos of the models
- opening hours, prices, dimensions of each model, stock
- length and conditions of the guarantee
- whether it delivers or fits, and how to become a distributor
- names of the colours C1, C2, C3, U1, U2, UA and UB
- the remaining models: 5 metal doors with two locks and 3 interior doors with glass
- a current list of distributors and the current technical approval

## Choices

- `robots.txt` closes `/app/` and `/?page=`. Product photos, logo and the later list pages are there: they were not opened, copied or linked as images. Each range links to its official page instead.
- Colours: dark red and slate from the site's own HTML, and a warm yellow.
- First screen: our own schematic drawing of a metal door with the thirteen parts named in the fitting instructions (`src/components/Cutaway.tsx`). Question: can the company send a drawing or photo of one of its own doors?
- `DoorDrawing.tsx` draws a door for each range and shows only what the range's name says: locks, leaves, glass, published measure.
- Only the founding year, 2007, is used. "Leader" claims are left out.
- Question: which core do the interior doors have today, solid wood or a wood frame with paper honeycomb?
- `montaj-detaliu-3.webp` is cut again from the scan, with the whole drawing in the frame and the stamp left out.
- Question: how many locking points do the metal doors have?
- Address: Bd. Voluntari, as on Contact.
- Question: in which widths are the interior doors made?

## For the next site

- A scanned leaflet can carry another maker's artwork. Draw the parts yourself, and build the share picture from the same drawing.
- When photos are off limits, a small parametric drawing per range is more useful than an empty box.
- A county picker should list the counties without a distributor too, and send them to the firm's sales phone.
- A helper called from both a server and a client component must not live in the `'use client'` file.
- Compare every cropped drawing with the scan it comes from: a crop had lost the bottom line and one label's leader line.
- A numbered legend in two columns: use CSS `columns`, not a grid with fixed rows, or one long line opens a gap in the other column.
- Two drawings beside a short text leave the text column empty. Give the wrapper `display: contents` and put the second drawing under the text.
