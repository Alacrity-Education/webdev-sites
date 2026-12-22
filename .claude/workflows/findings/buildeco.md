# buildeco

Redesign prototype for BuildEco, wooden houses, Mureș county. Source: http://www.buildeco.ro/ (five pages, Romanian, read on 22 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`: introduction, range, about. The advantages of a wooden house moved to `/tehnologie` |
| Tehnologie | `/tehnologie` |
| Preturi | `/preturi`: prices, stages of finish, range |
| Galerie | `/galerie`, same five categories; the home page cards link to them, as in the original |
| Contact | `/contact`: phone, e-mail, Facebook link |

The original menu is flat, so there are no dropdowns. The highlighted button is the phone number.

## Open placeholders

- Street address, opening hours, legal name and tax code. The company's pages give only "Târgu Mureș".
- Date of the prices, VAT, what is paid separately, payment stages, warranty.
- How an offer is made: reply time, documents, contract.
- Size, place, year and plan of each house.

## Notes

- Prices (150 and 340 euro/mp) carry no date on the source page. Every place that shows them says so, with the date we read them.
- Left out: the share of wooden buildings worldwide and the ten-year energy price comparison, which have no source or date. The other advantages are attributed to the company.
- The gallery groups several photos behind each cover picture. The three house sequences follow those groups.
- Photos are at most 625 px wide: they stand beside the text or four in a row, never across the page. All are linked over https.
- The office building's site photos have a printed date (March and April 2006), repeated in the captions.
- The e-mail button opens a message with questions already written (what, project, stage, area, place). The list is ours, based on the choices the company describes.
- The logo is redrawn as SVG from the published pictures. The band above the footer repeats its roof truss.
- The Facebook link was not opened.
- Code started from the `lignaprod` branch. New blocks: `Album` (photos grouped by building, numbered when they show the order of work) and `Compare` (stages side by side).
