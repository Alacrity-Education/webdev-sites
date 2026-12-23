# crisserv (SC CRISSERV SRL, Mediaș)

Source: https://crisserv.ro/ (read on 23 December 2026). Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| DESPRE NOI | `/despre-noi` |
| PRODUSE | Produse (dropdown): `/tipografie`, `/papetarie` |
| CONTACT | `/contact` |
| MAIL | not carried over; the company's e-mail addresses are on `/contact` |
| Cititi despre: Cursuri | Servicii (dropdown), `/cursuri` |
| Cititi despre: Tipografie, Papetarie | Produse, `/tipografie` and `/papetarie` |
| Cititi despre: V.T.P. | Servicii, `/verificari-tehnice-periodice` |
| Cititi despre: R.S.V.T.I. | Servicii, `/rsvti` |
| Cititi despre: S.S.M., Documentatie pentru SSM | Servicii, `/ssm` and `/ssm#documentatie` |
| Latest News: Programul Operational sectorial | `/despre-noi#proiecte-europene`, word for word |
| Latest News: MAGAZIN ONLINE | its product description is on `/tipografie` and `/papetarie` |

## Choices

- Crane yellow stands for lifting equipment, indigo for the print shop. The first screen joins them: a bridge crane carrying registers.
- No photos. `robots.txt` keeps `/images/` closed to robots, so no file from there was opened or linked; the name is set as text.
- Product lists as data in `content/products/`, all 109 printing and 118 stationery items. They are grouped by use, and abbreviations are written out where the meaning is certain.
- The lists can be ticked; the choice opens as an e-mail or is copied. Nothing is sent from the page.
- The ISCIR authorisations have their year in the heading and a request to ask for the current ones; so has `/rsvti`. Courses and the school in Târnava are told as of 2013.
- Code skeleton from `site/agrimex`; menu from `parts/`.

## Open placeholders

Opening hours; course calendar, fees and documents; photos.

## Questions for the company

- What are the opening hours of the office, workshop and shop?
- Which ISCIR authorisations and which quality certificate are in force (number, validity)?
- Which courses run now, with what dates and fees, and does the arrangement with the school in Târnava continue?
- Which phone numbers and e-mail addresses should customers use?
- Which safety documents does the company prepare for clients?
- Which printing and stationery products are still offered, and which are out of the range?
- Is there an online shop today, and at what address?
- Which EU project logos should stand beside the two notices on `/despre-noi`?
- Where is the second work point?
- Is there a logo file, and photos of the workshop, crane work, print shop and store?

## For the next site

- Long product lists: map every line number of the original to its new name in a script and assert that each is used once.
- CSS `columns` with `break-after: avoid` on the `legend` keeps group titles with their first row.
