# bestprofi: BESTPROFI IMPEX SRL, hygiene courses

Source: http://www.bestprofi.ro/. Romanian only.

## Original menu (flat, 4 items) and where each item went

| Original | Here |
| --- | --- |
| CURSURI de IGIENA (home page) | `/`; its list of legal acts and the fines are on `/legislatie`, linked from the home page and the footer |
| PLAN HACCP ISO 22000 | `/haccp` |
| PARTENERI | `/parteneri`, names as text |
| CONTACT | `/contact`; the form is linked, not copied |

The menu stays flat because the original has no groups.

## Questions for the firm

- Courses: price, duration, dates, venue, enrolment steps, certificate and its validity? Who attends modules 2 and 5?
- Number, date and validity of the approvals in force?
- Which legal acts should the pages name today?
- HACCP: price, stages, duration?
- Which partners may be named, and for what period and services?
- In which counties are courses and HACCP plans offered?
- Opening hours, tax code, trade register number?
- Can you send photographs?

## Choices

- The approval, the partner list, the fines and the legal acts are dated 2011, with a request for the versions in force.
- The home page has 26 counties for courses, the HACCP page 24.
- Partners are named as text; no logo is linked or copied.
- The centre's full name comes from the banner.
- The first screen uses the winged staff from the company's badge.

## For the next site

- A sharp round badge (1461 px) traces well: `magick -colorspace Gray -threshold 55%`, then `potrace`. For one part of it, enlarge the crop 4 times, label the connected areas (`scipy.ndimage.label`) and trace only the wanted ones.
- County map: Natural Earth 10m admin-1 (public domain), filtered to RO, whole-number coordinates at 1000 units: 60 KB. The covered counties are fixed in `public/judete.svg`; change the file when the list changes.
- A share image made by replacing the page's content in the browser comes out wrong, because React draws the page again. Open the page with `javaScriptEnabled: false`.
- `](` in the built HTML can be only in React's data (list keys), not in visible text. Check the visible text.
