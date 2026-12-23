# condorcamp

Source: http://www.condor-camp.ro/ (read on 23 December 2026; the same addresses also answer on https). Romanian
only. A shop-like catalogue: 5 items in the top bar, four product groups with flyouts in the left column.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` (logo, footer); the company text is on `/despre-noi` |
| Galerie foto | `/galerie-foto`, grouped by subject |
| Cerere de oferta | `/cerere-de-oferta`: the visitor's list, sent as an e-mail; the firm's form is linked |
| Oferta de produse | `/oferta-si-comenzi` |
| Contact | `/contact` |
| Echipamente pentru piloti aviatia militara (3 headings, 11 entries) | `/echipamente-piloti`, one page; each entry is an anchor |
| Echipamente salvare si recuperare pentru aviatie (4 headings, 22 entries) | `/salvare-si-recuperare` and one page per entry |
| Containere aeriene pentru desant | `/salvare-si-recuperare#containere`, "Detalii la cerere" |
| Parasute (8 entries) | `/parasute`; "salvare echipaj" and "Piese de schimb" are "Detalii la cerere" |
| Consultanta (4 entries) | `/consultanta`, one page with the four services |
| Despre noi (footer) | `/despre-noi` |
| Search box | `/produse`, also from the magnifier in the header |

The four product groups became top-level items, so the bar has seven. Every product has its page, `/produs/<name>`.

## Content choices

- 311 catalogue entries became 280 products: the same article listed in two categories, or once per photo, is one page.
- `type` in `content/products/` is a short Romanian name for each article, written for this prototype. The published
  English name and description stay as they are, marked `lang="en"`.
- Two suits listed only under the whole group stand under "Costume pentru piloți".
- No prices: they are confirmed on request.
- Six vests and flotation sets carry a line saying they come only on special order (`specialOrder` in the product file).
- Colours: the greens of the logo, traced to SVG from the published picture. The blue is the sky of the first photo.
- One published gallery picture is not used.

## Questions for the firm

- Are the opening hours, the fax number and the order line 0751 100 174 current?
- Is the bank account for advance payments current?
- Which company details (trade register number, tax code) should the site show?
- Which quality certificate is in force (standard, issuer, validity)?
- Which articles of the catalogue are still supplied, and is there a current offer?
- Can you describe the consulting services, the aerial containers, the aircrew rescue parachutes and the spare parts?
- Are there technical data for the parachutes and the pilots' equipment?
- Are the short Romanian names of the articles the ones you use?
- Are there photos for the articles that have none?

## For the next site

- Descriptions pasted from makers' catalogues sit in nested layout tables. A small parser that keeps a table only when
  it has two filled columns and no list inside turned all of them into paragraphs, lists and data tables.
- With almost 300 static pages, read the catalogue once per build process (`src/data/site.ts`).
- A photo with plain sky can fill a wide first screen: the colour of its edge as background and a CSS mask that fades the
  photo into it. The photo is shown near its own size.
- An uneven dropdown (11, 5, 2 and 4 links) needs its groups placed by hand in the grid; see `globals.css`.
