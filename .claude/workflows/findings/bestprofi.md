# bestprofi: BESTPROFI IMPEX SRL, hygiene courses

Source: http://www.bestprofi.ro/ (4 pages, Romanian, read December 2026). No robots.txt, no terms page.

## Original menu (flat, 4 items) and where each item went

| Original | Here |
| --- | --- |
| CURSURI de IGIENA (home page) | `/`; its list of legal acts and the fines are on `/legislatie`, linked from the home page and the footer |
| PLAN HACCP ISO 22000 | `/haccp` |
| PARTENERI | `/parteneri`, names as text |
| CONTACT | `/contact`; the form is linked, not copied |

The menu stays flat because the original has no groups.

## Choices where the pages differ

- Counties: the partners page lists 26 entries for courses (with Olt and Suceava), the others 24. The home page uses the 26. The HACCP page keeps its own list of 24.
- "Ordinul 1955/11995" is written 1955/1995. The other acts keep the company's descriptions, with diacritics; the description of Order 976/1998 should be checked by the company.
- The 2011 fines appear only on `/legislatie`, with the year in the heading and a request to check today's amounts.
- Partners: only names that a visitor can see or read on the page today. The logos are on third-party hosts, so none is linked or copied.
- The centre's full name, "Centrul Național de Instruire pentru Noțiuni Fundamentale de Igienă", stands in the banner of every original page; the home page gives it beside the approvals.
- Approvals: the two ministries as the company names them; no number or date is published.

## Open placeholders

- Courses: price, duration, dates, venue, enrolment steps, certificate and its validity; who attends modules 2 and 5
- Approvals: number, date, validity
- HACCP: price, stages, duration
- Partners: period and services
- Contact: opening hours, tax code, trade register number
- No photographs are published; the first screen uses the winged staff from the company's badge

## For the next site

- A sharp round badge (1461 px) traces well: `magick -colorspace Gray -threshold 55%`, then `potrace`. For one part of it, enlarge the crop 4 times, label the connected areas (`scipy.ndimage.label`) and trace only the wanted ones.
- County map: Natural Earth 10m admin-1 (public domain), filtered to RO, whole-number coordinates at 1000 units: 60 KB. The covered counties are fixed in `public/judete.svg`; change the file when the list changes.
- A share image made by replacing the page's content in the browser comes out wrong, because React draws the page again. Open the page with `javaScriptEnabled: false`.
- `](` in the built HTML can be only in React's data (list keys), not in visible text. Check the visible text.
