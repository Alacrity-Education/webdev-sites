# marmoserv

MARMOSERV CONSTRUCT SRL, Pitești, Argeș. Official website: http://marmoserv.ro/ (read 23 December 2026; one page, Romanian only).

## Original menu and where each item went

The menu is flat and has three items. They keep their labels and order. The services described on the same page got their own pages, placed first.

| Original | Here |
| --- | --- |
| text and side column: engraving, laser cutting | `/gravura-si-decupare` |
| text and side column: cladding, floors | `/placari-si-pardoseli` |
| side column: funeral monuments | `/monumente-funerare` |
| Galerie Foto | `/galerie-foto`, with links to the company's five albums on MyAlbum |
| Tur Virtual | the album of the two halls is on `/galerie-foto` |
| Contact | `/contact` (the highlighted button) |

## Questions for the company

- How is an offer made, what are the lead times, delivery, fitting and warranty, the weekend and holiday hours, and the tax and registry numbers?
- Is there a panorama of the workshop to show?

## Choices

- The first screen is the company's mark, an M of six squares, with its own photos in the four grey squares. Same four photos as the collage on the official home page, cut apart. They are 340 px wide, so no page shows them larger.
- The mark is redrawn as SVG in `src/components/Mark.tsx`.
- The drawing of the largest piece is to scale: 2500 × 1300 × 300 mm. The official text gives this size for engraving, cutting and computerised work together, not for one machine.
- The street sketch follows the map on the official website, which looks like OpenStreetMap, hence the credit.
- Each mention of the opening hours asks visitors to phone first.
- "Loc de top" and "cel mai avantajos raport calitate/preț" are left out: they compare the company with others.

## Photos on MyAlbum

- MyAlbum photos are not fetched: the host answers 403 for `robots.txt`, and MyAlbum is not the company's own website. They are neither shown nor copied, and nothing that can be read only in them (prices per m² on sample boards) is used. If they are allowed later, add records in `content/media/` and list them in the `photos` blocks.

## For the next site

- A collage on a small website can be cut into separate photos. Show them no larger than they are.
- `src/components/Drawings.tsx` has a simple street sketch: enough to find a place, without a map service.
- Labels in an SVG that grow on phones can be cut off at its edge, and an overflow test does not see it. Compare each `text` box with its `svg` at 320 and 375 px, and anchor labels near the right edge with `textAnchor="end"`.
