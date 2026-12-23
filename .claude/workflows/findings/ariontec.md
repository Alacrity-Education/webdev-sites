# ariontec

Ariontec SRL, Mediaș: assembly of electrical and electromechanical parts. Pages read on 23 December 2026.

## Sources

- https://www.ariontec.ro/index.htm and https://www.ariontec.ro/montaj.htm (all texts, figures and contact details)
- The ISO 9001 certificate, in Romanian, English and German (PDF, linked from both pages)
- No robots.txt and no terms page. The site is in Romanian.

## Menu

| Original | Here |
| --- | --- |
| Home | `/` |
| Tile "Montaj piesele", to `montaj.htm` | first screen of `/`, and `/servicii#montaj` |
| "Motto-ul societății", "Ariontec SRL în cifre" | `/`, first section |
| "Servicii": Montaj | `/servicii#montaj` |
| "Servicii": Achiziționare componente | `/servicii#achizitionare` |
| "Calitate" | `/calitate` |
| "Download Certificate" (Romana, English, Deutsch) | `/calitate`, links to the PDFs |
| Three small charts under "Calitate", and the photos of the office, the forklift, the wooden crates and one more work hall | not carried over; five photos of halls, storage and assembly, one of the staff and the TÜV mark are used |
| Address, phone, e-mail, fax | `/contact` and the footer |

The original has no groups, so the menu is flat: Acasă, Servicii, Calitate, Contact, and the phone number as the button.

## Decisions

- Photos are linked and never shown wider than the file. The first screen is a drawing of our own:
  a junction box taken apart, between the two arcs of the logo. It is an illustration, not a product of the company.
- The logo is redrawn as vectors (`src/components/Logo.tsx`), from the logo on the company's website.
- The number of employees always carries its date, January 2023.
- The certificate is valid from 26 October 2026 to 30 September 2029. After that, change `/` and `/calitate`.

## Placeholders

- Working hours, on `/contact`.

## Questions for the company

- What are the working hours?
- How many people work there now?
- Which parts are assembled at present, and may they be shown?
- Which photos of the halls should be used at large size?
- Should requests for offers go to sales@ariontec.ro?

## For the next site

- Turning a PNG logo into vectors: letters rebuilt from a matching font (sheared, then fitted to each letter's box with fontTools)
  and arcs drawn by hand came out cleaner than a trace with `potrace`.
- `src/components/Assembly.tsx` draws an isometric view from plain x, y, z coordinates, at build time. Useful for a first screen without a photo.
