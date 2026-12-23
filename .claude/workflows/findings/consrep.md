# consrep

Redesign prototype for CONSREP CONSTRUCT SRL, building contractor, Caracal (Olt). Source: https://consrep.ro/ (Romanian only), read on 23 December 2026. `robots.txt` holds only comments.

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

## Questions for the company

- Year, client, value and status (in progress or finished) of each work; place and year of the demolition photos?
- Which certificates are in force? The published ones are shown with their dates.
- Today's number of employees ("over 180" is only on `/despre-noi`, with a request to phone), fiscal code, registration number, equipment?
- Opening hours, mobile number, contact person?
- Address: is nr. 63A the working address and nr. 82 the registered office? `/contact` gives nr. 63A and marks the registered office as open.
- Is there another photo of the Caracal building (`civile/1`)?

## Choices

- Founded in 1997, from "Despre noi"; "over 15 years of experience" from the front page is left out.
- Place names got their diacritics. "Silistoara" is written Siliștioara. "RIS brichetare" is kept as published.
- "basa + dig pamant" is read as "bașă și dig de pământ".
- Station names keep the company's numbers and types ("Craiova 1, tip VA").
- The front page photo's caption says only what it shows. The photo of the yellow apartment block is left out.
- "(R 11 Martie 2010)" on the three All Cert certificates is left out of the page.
- Left out of the Bacău album: `industriale3/104`.
- The grouping of works and of services under headings is ours; every published item is listed.
- Alt texts describe only what is visible.

## Notes

- Code started from `vasistas` (page renderer, blocks) and `arnold` (gallery). New blocks: `Highlights`, `Register` (a table that stacks on phones), `Groups`.
- Photos are linked. Only the three photos of the agricultural shelter are copied, in two sizes.
- The photos are 1000 px wide, so the front page shows a 960 px panorama inside the text column, not across the screen.
- Logo: tracing the alpha channel of a PNG gives cleaner letters than tracing its colours, when the letters have an inner shadow. Straight shapes are quicker to redraw as a polygon.
- OpenStreetMap finds "Strada General Magheru, Caracal", not the longer official name. Try a map search before linking to it.
