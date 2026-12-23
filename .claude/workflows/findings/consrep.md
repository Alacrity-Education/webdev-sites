# consrep

Redesign prototype for CONSREP CONSTRUCT SRL, building contractor, Caracal (Olt). Source: https://consrep.ro/ (Romanian only), read on 23 December 2026. The footer says "Copyright © 2012"; no terms page. `robots.txt` holds only comments.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima Pagina | `/`: works first, then the four fields with photos, the company, contact |
| Despre Noi | `/despre-noi` |
| Servicii | `/servicii`: all 19 fields, in four groups of ours |
| Portofoliu (a page, and a dropdown) | dropdown; its own page is "Toate lucrările", `/portofoliu` |
| constructii industriale, civile, agricole, demolari | same names, `/portofoliu/...` |
| Certificari | `/certificari` |
| Contact | `/contact` |

## Open placeholders

- Year, client, value and status (in progress or finished) of each work; place and year of the demolition photos.
- Certificates in force: the published ones were valid until 2012 and 2013, and are shown with their dates.
- Today's number of employees ("over 180" has no date: it is only on `/despre-noi`, with a request to phone, not on the front page), fiscal code, registration number, equipment.
- Opening hours, mobile number, contact person.

## Choices to confirm with the company

- Address: the contact page gives nr. 63A. The certificates of 2007-2010 call it the working address and give nr. 82, same street, as the registered office. `/contact` gives nr. 63A and marks the registered office as open.
- Founded in 1997, from "Despre noi"; "over 15 years of experience" from the front page is left out because it ages.
- Place names got their diacritics. "Silistoara" is written Siliștioara. "RIS brichetare" is kept as published.
- "basa + dig pamant" is read as "bașă și dig de pământ".
- Station names keep the company's numbers and types ("Craiova 1, tip VA"); their meaning is not explained in the source.
- The front page photo has no name in the source, so the caption says only what it shows. The photo of the yellow apartment block is left out for the same reason.
- The three All Cert certificates also carry "(R 11 Martie 2010)" beside the issue date; it is left out of the page because its meaning is not given.
- Left out of the Bacău album: `industriale3/104`, where another company's name fills the picture.
- The outside photo of the Caracal building (`civile/1`) shows a letting notice with two phone numbers. Ask for a newer photo.
- The grouping of works and of services under headings is ours; every published item is listed.
- Photos have no captions in the source: alt texts describe only what is visible.

## Notes

- Code started from `vasistas` (page renderer, blocks) and `arnold` (gallery). New blocks: `Highlights`, `Register` (a table that stacks on phones), `Groups`.
- Photos are linked. Only the three photos of the agricultural shelter are copied, in two sizes.
- The photos are 1000 px wide, so the front page shows a 960 px panorama inside the text column, not across the screen.
- Logo: tracing the alpha channel of a PNG gives cleaner letters than tracing its colours, when the letters have an inner shadow. Straight shapes are quicker to redraw as a polygon.
- OpenStreetMap finds "Strada General Magheru, Caracal", not the longer official name. Try a map search before linking to it.
