# sanco

Source: https://sanco.ro/ (Romanian). `robots.txt` closes nothing. Photos come from its `wp-content/uploads/2013/10/`.

## Original menu and where each item went

One bar of seven items without groups, so the menu here is flat too, in the same order.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Servicii | `/servicii` |
| Echipamente | `/echipamente` |
| Portofoliu | `/portofoliu` |
| Stiri | `/stiri`, with fragments of the two articles of 22 October 2013 |
| Cariera | `/cariera` |
| Contact | `/contact` |

The red button in the bar is the phone number.

## Placeholders

- Opening hours (`/contact`).
- Full text of the two articles (`/stiri`).

## Questions for the company

- Which ISO 9001 certificate is in force, and may it be shown?
- Until when is the CHARTEK applicator qualification valid?
- Which jobs are open, and how should a CV be sent?
- Is post@sanco.ro the right address for requests for offers? It is published with the job notice.
- Which ships, years and shipyards may be named under the photos?
- Are there photos of metallising and of the blasting towers, and larger copies of the present ones?
- Is an English version wanted?

## Choices to confirm

- The equipment list is grouped by operation. Anything whose use is not stated (compressors, DUOMIX pumps, high-pressure pumps, dehumidifiers, heaters) stands under "Alte echipamente".
- Blasting work is described only by the equipment the company lists.
- Photos have no captions; their alt texts say only what is visible.
- Bureau Veritas is named as the ISO 9001 certifier because the company shows that mark on every page.
- The map marker is the point the company marks on its own contact map.
- Logo redrawn as SVG from the published one.

## For the next site

- First screen: the coloured panel changes from blue to red at 64% of its height, the height at which the hull in the photo does. The panel and the photo share one grid row pair (`64fr 36fr`), so the line holds at every width.
- Photos of 800 px: give the picture 55% of the width instead of the whole screen.
- Map: a small area from `api.openstreetmap.org/api/0.6/map?bbox=` is enough when Overpass does not answer. River outlines come in pieces; join both banks by hand. The company's address was also found there, which confirmed the marker.
- Logo with three flat colours: enlarge 12 times, make one mask per colour, trace each with `potrace`, redraw the long curves by hand.
