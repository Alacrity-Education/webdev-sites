# makabi

Source: https://makabi.ro/ (Romanian only), read on 23 December 2026. No `robots.txt` file (404), no terms page; the footer has a plain copyright line.

## Original menu and where each item went

A flat menu of six items, so this site has no dropdowns either. Same order; "Home" became "Acasă".

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre Noi | `/despre-noi` |
| Produse | `/produse` |
| Lucrari | `/lucrari` |
| Anunturi | `/anunturi`; the document stays on the official page, linked from here |
| Contact | `/contact` |

The sidebar's "Noutati" and "Contact" boxes became the announcement on the front page and the green contact band.

## Open placeholders

- Presentation of the company: history, team, equipment, certificates (`/despre-noi`).
- Panels: manufacturer, thicknesses, sizes, colours, price, delivery (`/produse`).
- Works carried out: name, place, year, area, photos (`/lucrari`).
- Opening hours (`/contact`).

## Choices to confirm with the company

- Address: Calea Baciului nr. 179 B, as on every page of the website. The 2012 announcement plans another registered office
  after the division, so the pages label this one "Adresă", not "Sediu", and ask visitors to phone before they come.
- The register number is from 2008, but no page gives a founding year, so none is shown.
- The announcement: only its title and date are shown, with a link to the official announcements page.

## Pictures

The original pictures are generic and show no work of the company, so none is used. All drawings are ours and marked as illustrative:
`Scene.tsx` (first screen), `Building.tsx` (one for each field of activity), `Panel.tsx` (wall and roof panels).
The logo is redrawn from the lettering in the website's header.

## For the next site

- A trade with no photos can carry a site with drawings, if each one stands for something the company really lists.
- `Scene.tsx` is an SVG with `preserveAspectRatio="xMaxYMax slice"`: the part on the right stays visible on phones, and the drawing always stands on the band below.
- Share image: a 1200 × 630 screenshot of the first screen, with the header and buttons hidden.
- Six short items and a phone button fit in the bar from 1024 px.
