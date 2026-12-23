# nicoelectroservice

NICO ELECTROSERVICE SRL, electrical installations, București. Source: https://nicoelectroservice.ro/, read 23 December 2026
(`/`, `servicii.html`, `proiectare.html`, `personal.html`, `certificaril.html`, `portofoliu.html`, `cariere.html`, `contact.html`).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi`, first in the "Despre noi" dropdown; summary on `/` |
| - Proiectare | `/servicii#proiectare` (same list as in Servicii) |
| - Personal | `/personal` |
| - Certificari | `/certificari` |
| Servicii | `/servicii` |
| Portofoliu | `/servicii#portofoliu`, placeholder |
| Cariere | `/personal#cariere`, placeholder |
| Contact | `/contact`, the button |

## Decisions

- Texts are the company's own; "SC" left out of the name.
- The ANRE certificate is on its own page only, with its validity in the heading. The home page makes no certification claim.
- Voltages stand only in the list on `/servicii`, as "până la 110 kV", with a request to phone about the certificates in force; the home page repeats the request.
- First screen: own drawing (`src/components/Scene.tsx`) of the works the company names. No photos; the certificate is linked.

## Open placeholders

List of works, open positions, office hours, ANRE certificates in force with their voltages.

## Questions for the company

- Which ANRE certificates are in force now, and for which voltages?
- Up to which voltage does the company design and execute installations?
- Which works can be listed in the portfolio, with photos?
- Are there open positions?
- What are the office hours?
- Is the fax still in use?

## For the next site

- Structure and helpers (`Section`, `Facts`, `Prose`, `Md`, `Call`) come from `site/amperproiect`; the blocks `Services`, `Columns`, `Certificate` and the drawing are new.
- The emblem's letters are traced with `potrace`; the rings are plain circles.
- A wide drawing with `preserveAspectRatio="xMidYMax slice"` and a fixed height keeps its size on narrow screens and cuts the sides, so labels never shrink. Put the main subject in the middle.
- The share picture is a 1200 x 630 screenshot of the home page with the menu and buttons hidden.
