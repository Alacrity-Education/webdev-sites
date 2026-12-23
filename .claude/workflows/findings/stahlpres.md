# stahlpres

Source: https://stahlpres.ro/ (Romanian only, six pages). Page structure borrowed from `site/tflavanda` (plain CSS,
own blocks); first screen, colours, font and blocks are this site's own.

## Original menu and where each item went

A flat menu of six items; labels and order are kept.

| Original | Here |
| --- | --- |
| Home | `/` |
| Servicii | `/servicii` |
| Oferta | `/oferta`, which links to the company's own form |
| Produse | `/produse` |
| Portofoliu | `/portofoliu`, 39 photos with the company's codes AB0 to AB38, grouped by kind of part |
| Contact | `/contact`, with a map and a link to the company's own form |

## Questions for the company

- What are the opening hours and the e-mail address (placeholder on `/contact`)?
- Which name, registration number and street number should the footer show?
- Do 12 presses and 3.5 to 50 tf still apply? The pages ask visitors to confirm by phone.
- What do you call the parts in the portfolio? The captions only describe what the photos show.
- What does "AVI" stand for in "Sudură AVI, MIG-MAG, TIG"? It is kept as published.
- Which strip thicknesses and widths, minimum quantities and drawing formats do you accept?
- Is there a photo of the sofa frames, and are there larger originals of the two workshop photos (900 px wide)?
- Is there a vector file of the logo? The shield and press were redrawn from a 150 px picture.

## Choices

- Portfolio tiles are cropped copies, so that each part fills its frame. The enlarged photo is the company's own file.
- The map is drawn from OpenStreetMap data around the point on the company's own map (47.786028, 22.802229).

## For the next site

- Studio photos on a pale ground: give the first screen the same ground colour and fade the photo's edge with
  `mask-image`; title and photo then share one surface.
- To crop many product photos alike, fit a smooth background to the brightness, keep what differs from it, and crop
  to that box with a fixed margin.
- One request to the OpenStreetMap API with a small `bbox` gives enough data for a location map. Put the labels over
  the SVG as HTML, so they stay readable on phones.
- Roboto Flex with `axes: ['wdth']` gives a narrow cut for headings and the normal width for text in one family.
- A spacing rule such as `.stack > * + * { margin-top }` also hits a `<dialog>` among the children and moves it off
  centre: give the dialog `margin: auto`. Stop the page behind it from scrolling with `html:has(dialog[open])`.
