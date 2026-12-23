# interaxconstruct

Source: http://interaxconstruct.ro/ (Romanian text, English menu labels, no second language).
Trade: general building contractor and construction consultancy, Bucharest.
Structure and components were taken over from `site/vasistas`, the photo gallery from `site/arnold`.

## Original menu and where each item went

A flat menu of six items, so this site has no dropdowns either. Same order, labels in Romanian.

| Original | Here |
| --- | --- |
| Home | `/` |
| Company | `/companie` |
| Services | `/servicii`, with a section for each of the five groups |
| Portfolio | `/portofoliu`, photos that open enlarged |
| Link | `/linkuri` |
| Contact | `/contact`; the contact form stays on the company's own page, linked from here |

## Decisions

- Text comes from the company, services and contact pages, with diacritics added. The front page shows a shorter list of services; the full lists are on `/servicii`.
- Kinds of works are given as the company's experience, as on its own page.
- Photos (800 x 600) are resized copies in WebP. 13 of the 16 portfolio photos are shown; in the other three (1004, 1005, 1006) signs of other companies can be read through the window.
- Alt texts describe only what can be seen. No place, year or client is given.
- Logo redrawn as SVG from the published one; the notched end of its band marks the lists.
- First screen: a row of three photos from edge to edge, with title and text on white under it; phones show one photo.
- The map link opens the building with number 31A in OpenStreetMap.

## Questions for the company

- Which works do the portfolio photos show: place, year, what was done?
- Are there photos of structural, industrial, strengthening or restoration works?
- Is the address an office open to visitors, and at what hours?
- Which of the two phone numbers should customers call first? 0727 317 630 is used on the buttons, because it stands first in the contact block.
- Which registration details and founding year should be shown?
- Which addresses should the links page give for iordan & lalut design, MyCeramic and Ville des Fleurs?

## For the next site

- A thin logotype of a few pixels traces badly. When its letters are close to Helvetica, outlines of Liberation Sans fitted to the measured box (`fontTools`, `SVGPathPen`) are cleaner.
- 13 photos fill a grid evenly at two, three and four columns if the first one is large (full row, or 2 x 2 at four columns).
- With a phone button beside the menu button, a logo 11.5 rem wide overflows at 375 px. Compare the width of the screenshot with the width asked for.
