# electrotiron

Source: https://electro-tiron.ro/ (Romanian only, four pages, read in December 2026). No robots.txt rules, no terms page.
Structure and helper components (`Section`, `Facts`, `Prose`, `Md`, `Call`) come from `site/amperproiect`; first screen, drawing,
colours, type and page order are this site's own.

## Menu

The original menu is flat, so this one is too, with the same labels and order.

| Original | Here |
| --- | --- |
| Despre noi (the home page) | `/`, with the text under "Despre noi" and the certificates at `/#certificari` |
| Servicii, with "Galerie foto" | `/servicii`, one row per service, gallery at `#galerie` |
| Portofoliu | `/portofoliu` |
| Contact | `/contact` |
| Mail icon | Contact page and the e-mail buttons |

## Decisions

- Interior wiring and connections are named on the home page of the source, the other services on its services page. Both are listed on `/servicii`.
- The client list carries the year 2008, the year in the source's footer. All 20 clients are kept, grouped by kind of work. Abbreviations are not expanded.
- The ANRE attestation is shown with its date (11.11.2004) and term (5 years), the AEROQ certificate with its edition of the standard, and visitors are asked to request the current ones.
- The four photos have no captions in the source: ours describe only what is visible, without client or place.
- Colours: black and light grey from the emblem, burnt orange from the source's menu buttons.

## Technical

- The logo is 121 x 85 px. Tracing it gave wobbly curves; drawing the arcs as SVG ellipse arcs fitted to the measured edges was cleaner. Lettering: Goblin One, stretched, as paths.
- `src/components/Symbol.tsx` and `src/blocks/Line.tsx` draw the services as a single-line diagram: horizontal from 960 px, vertical below.
  On phones the transformer and connection symbols are turned with CSS so the conductor runs through them.
- Photos are 600 px wide, so the first screen puts one beside the title and none is shown larger.
- Menu breakpoint: 960 px (`site-menu.css` and `globals.css`).
- In zsh write `"${ref}:path"` in `git show`; `$ref:src` is read as a modifier.

## Questions for the company

- Which ANRE attestation and which quality certificate apply now (number, type, validity)?
- Which e-mail address should customers use?
- What are the working hours, and which area do you serve?
- Which recent works, with year, place and photos, may be shown?
- Is there a larger version of the logo?
