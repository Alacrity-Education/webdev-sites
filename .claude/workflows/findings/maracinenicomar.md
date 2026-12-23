# maracinenicomar (Mărăcine Nicomar, Buzău county)

Official site: http://maracine-nicomar.ro/. Romanian. Tan, dark brown and a
little red from the firm's sign, Archivo. First screen: a drawing compass on a flat tan field, drawn as SVG.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Pagina principală | `/` |
| Domeniul de activitate | `/#domeniul-de-activitate` |
| Portofoliu de lucrari | `/#portofoliu-de-lucrari` |
| Baza tehnico-materiala | `/#baza-tehnico-materiala` |
| Despre noi | `/despre-noi`: company data, certificates, map link |
| Contact (e-mail link) | `/contact` |

The original menu has no groups, so the bar is flat.

## Sources

- Name, addresses, phone, fax, e-mail, trade register number, tax code, certificates: the header of every page.
- Map point and postal code: the map on Despre noi.

## Placeholders on the pages

Services, works, equipment, history and team, certificates in force, opening hours, street address in Beceni.

## Questions for the firm

- Which name and legal form should appear?
- Which services does the firm offer, and for whom?
- Which works and which equipment can be shown, with photos?
- Which certificates are in force, and until when?
- Which e-mail address should receive requests?
- What are the opening hours? Is the fax still in use? Is there a street address in Beceni?

## Choices

- Three menu items lead to the lines of one "De completat de firmă" box on the home page, not to pages of their own.
- Certificates are listed by number and standard, with a request to phone for those in force.
- The certification body's logo is left out. The firm's sign is redrawn in `src/components/Mark.tsx` and `public/favicon.svg`.
- Structure of components from geotopo; first screen, order and colours are different.

## For the next site

- `src/blocks/Opening.tsx`: a first screen without any photo. The share image is a screenshot of it at 1200 x 630.
- `missing` on a section or a row draws the marked placeholder.
- Six long menu items fit from 1280 px with 1rem text at weight 500 and a header row of 84rem.
