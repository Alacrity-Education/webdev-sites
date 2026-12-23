# centralbusinessplaza (Central Business Plaza, Cluj-Napoca)

Built on 23 December 2026 for https://centralbusinessplaza.ro/ (Romanian only).

## Original menu and where each item went

The original has a flat menu, so this one is flat too, in the same order.

| Original item | Here |
| --- | --- |
| Home, with "Proiect imobiliar modern" and "Ce oferim?" | `/` |
| Stadiu proiect | `/stadiu-proiect` |
| Apartamente | `/apartamente` |
| Birouri | `/birouri` |
| Spații Comerciale | `/spatii-comerciale`, with the ground floor and the basement parking |
| Foto&Video | `/foto-video` |
| Contact | `/contact`, the highlighted button |
| Facebook | footer and `/contact` |

The contact form became the phone number and the e-mail addresses.

## Sources

- Areas, rooms and layouts: the two area lists (XLS, October 2015) linked on Apartamente and Birouri. Unit numbers: the drawings of each unit.
- Counts of flats, 59 parking places, 2 lifts, S+P+12E: the home page.
- Phone, e-mail, area of the city: the Contact page.

## Placeholders

- Prices and rents, units available, visiting hours, company registration data (`/contact`).
- The drone film (`/foto-video`).

## Questions for the company

- Which flats, offices and shops are available, and at what price or rent?
- At what stage is the building, and are there newer photos?
- Which address should visitors use, nr. 9 or nr. 9-11?
- What is the usable area of the ground floor shop today?
- What are the conditions for the 59 parking places?
- Is there a drawing of office 18?
- Are the offices on floors 4 to 8 offered one by one, or also joined in threes as on the floor plans?
- Which e-mail address is for which kind of question?
- Where may the drone film be shown from?

## Choices

- Floors 4 to 8: the floor plan shows the offices joined in threes, the drawings show each office. The text above each plan says so.
- Every page with areas gives their month in the heading or beside the figure, and asks visitors to phone first.
- Renderings are captioned as such. The first picture is a resized copy of the largest rendering; the second site photo of February 2016 is cropped. All other photos, plans and documents are linked.
- Six of the panoramic photos are shown, one per view.
- `public/logo.svg` and `favicon.svg` are redrawn from the company's logo, with letters from Caladea.

## For the next site

- `src/components/FloorPanel.tsx`: the buttons of a lift as navigation. It links every level of the building across three pages and marks the one on screen. Useful for any building with a plan per floor.
- `src/components/Elevation.tsx`: the building drawn in SVG, coloured by use; a row of the list beside it lights up its part.
- `FloorPlan.tsx`: a plan with its table of units. On phones each unit becomes a two-line card instead of six stacked rows, which cut the page by a fifth.
- Narrow drawings need the viewer's box to have a minimum width, or its buttons wrap.
