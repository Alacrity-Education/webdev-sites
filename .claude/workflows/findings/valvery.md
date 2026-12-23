# valvery (valvery.ro)

Romanian only, 7 pages. Started from the code of `site/picoral`; text, drawings, colours, font and page order are its own.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Group site: Group | dropdown "Grup", first item `/grup` |
| Group site: Fabrica de Ambalaje | `/` (this site is the factory's) |
| Group site: Fractalis, Arbora | same dropdown, external links |
| Factory: Acasă | `/` |
| Factory: Group | dropdown "Grup" |
| Factory: Noutăți | `/noutati`: both notices word for word, then the extension plan |
| Factory: Certificate | `/certificate`: data as rows, links to the PDFs |
| Factory: Produse | `/produse` |
| Factory: Despre noi | `/despre-noi` |
| Factory: Contact | `/contact` |
| Message form on Contact | not copied: `/contact#oferta` offers phone, a prepared e-mail and a link to the form |
| Social networks (footer) | footer, not requested by us, so unchecked |
| Cookie policy | not needed: this site sets no cookies |

The order of the factory menu is kept.

## Questions for the firm

- Which ISO 9001 certificate is current?
- Are the hours 8–16 on working days still right?
- Which of the three phones should be used for offers?
- Can the firm send photos of the factory, the lines, the vehicles and the products?
- What are the maximum dimensions, the minimum order, the lead time and the delivery area?
- What is the current state of the extension plan?
- Which tax code, trade register number and bank account may be shown?
- Is Str. Constanței nr. 11 still the registered office? It comes from the certificates.

## Choices

- Position in the regional market in 2019 is not used: it compares the firm with others.
- The FSC logo is not used, only the data of the certificate.
- The four operations on the drawing in `/despre-noi` are the machines the firm names; the short explanations are ours.
- The map is drawn from OpenStreetMap; the point is the firm's own Google Maps place.

## For the next site

- No photos were available. The first screen is a box laid flat (`src/drawings/Blank.tsx`), drawn from length, width and height. On a phone it keeps its size and runs off the edge.
- A two-colour logo can be separated by colour (`magick -fx`, then `potrace`) into two SVG files. They show what two-colour print means (`src/blocks/Print.tsx`).
- The Overpass server answers 406 to the default name of `curl`. A plain tool name in `-A` works.
- `git checkout <branch> -- src` leaves the template's files in place: `git rm -r` the folders first.
- With a phone number, seven menu items and a button, the bar fits from 1200 px.
- Text along a street near the edge of an SVG map gets cut by `object-fit: cover`. Show the whole map from 768 px and crop it only on phones.
- Numbers inside a drawing need their own, larger size on phones (`r` and `font-size` in a media query).
