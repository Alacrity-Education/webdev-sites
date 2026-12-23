# almaclima

Source: https://almaclima.ro/ (Romanian only, read in December 2026). robots.txt allows everything, no terms page.
Page structure and helper components (`Section`, `Facts`, `Prose`, `Md`, `Call`) come from `site/electrotiron`; first screen, logo,
colours, type, portfolio and page order are this site's own.

## Menu

The original has two flat menus: six pages at the left and four picture buttons for the kinds of systems at the top.

| Original | Here |
| --- | --- |
| home | `/` |
| servicii | "Servicii" dropdown, "Toate serviciile": `/servicii` |
| Climatizare, Sanitare, Termice, Ventilatie (picture buttons) | The four pictures on the first screen, and in the "Servicii" dropdown: `/servicii#climatizare`, `#sanitare`, `#termice`, `#ventilatie` |
| portofoliu, with one photo album per work | `/portofoliu`, one entry per work with its photos |
| certificari | `/certificari` |
| parteneri | `/parteneri` |
| contact | `/contact`; the message form is replaced by phone and e-mail links |

## Decisions

- `content/globals/works.json` holds the 12 works once. `/portofoliu`, the four sections of `/servicii` and the home page are all drawn from it, so they cannot disagree.
- Each kind of system lists the works in which it was installed, with the equipment named in the portfolio. No other description was written.
- The works are called "din arhiva firmei", with an invitation to ask about recent ones. No years are given.
- Certificates: the end of validity is in the heading (TÜV 30.08.2010, ISCIR 11.10.2011). The ISCIR document is given as text only.
- "Climatizare (termice)" at Peugeot is listed under both kinds of systems, with the VRV units.
- Partners are a list of names. The six that also appear in the portfolio come first, with the equipment installed.
- Staff numbers and quantities are left out: they carry no date.
- Photos with recognisable people are not used.

## Technical

- The logo is 338 x 139 px. `potrace` gave wobbly rings at large size. Better: take contours at sub-pixel precision (`contourpy`), split them at the
  corners, fit one cubic per arc and an ellipse per hole. Error under 0.5 px, 3 KB, sharp at any size. The rings are scaled copies of each other,
  so the one that touches the lettering was made from its neighbour. Lettering: Nimbus Sans Bold as paths.
- `src/components/Viewer.tsx`: photos of one work with a `<dialog>`; arrows, Escape and a click outside work.
- Photos are 630 to 640 px wide, so nothing is shown larger. All are linked.
- Menu breakpoint: 1120 px (`site-menu.css` and `globals.css`).

## Questions for the company

- Which certificates and authorisations are valid now?
- What are the office hours, and which number takes service calls at night?
- In which years were the twelve works done, and which newer ones may be shown?
- Is the list of partners current?
- How many people work in the company now?
- Are there larger photos and a vector version of the logo?
- Is there a photo of a sanitary installation (hydrophore, water pipes)? The one used shows pipes and pumps in a boiler room.
- Was the certification for fire safety installations obtained?
