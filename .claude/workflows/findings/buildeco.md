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

## Questions for the company

- Street address, opening hours, legal name and tax code?
- Date of the prices, VAT, what is paid separately, payment stages, warranty?
- How is an offer made: reply time, documents, contract?
- Size, place, year and plan of each house?

## Notes

- Every place that shows the prices (150 and 340 euro/mp) gives the date they were read.
- Left out: the share of wooden buildings worldwide and the ten-year energy price comparison. The other advantages are attributed to the company.
- The gallery groups several photos behind each cover picture. The three house sequences follow those groups.
- Photos stand beside the text or four in a row, never across the page. All are linked over https.
- The office building's site photos have a printed date, repeated in the captions.
- The e-mail button opens a message with questions already written (what, project, stage, area, place). The list is ours, based on the choices the company describes.
- The logo is redrawn as SVG from the published pictures. The band above the footer repeats its roof truss.
- The Facebook link was not opened.
- Code started from the `lignaprod` branch. New blocks: `Album` (photos grouped by building, numbered when they show the order of work) and `Compare` (stages side by side).
