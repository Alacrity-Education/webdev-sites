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
- The client list is introduced as published without a year, "executate sau în curs de execuție". All 20 clients are kept, grouped by kind of work. Abbreviations are not expanded.
- The ANRE attestation and the AEROQ certificate stand under "Din prezentarea firmei", and visitors are asked to request the ones in force.
- Captions describe only what is visible, without client or place.
- Colours: black and light grey from the emblem, burnt orange from the source's menu buttons.

## Technical

- The logo is redrawn as SVG ellipse arcs. Lettering: Goblin One, stretched, as paths.
- `src/components/Symbol.tsx` and `src/blocks/Line.tsx` draw the services as a single-line diagram: horizontal from 960 px, vertical below.
  On phones the transformer and connection symbols are turned with CSS so the conductor runs through them.
- The first screen puts one photo beside the title.
- Menu breakpoint: 960 px (`site-menu.css` and `globals.css`).
- In zsh write `"${ref}:path"` in `git show`; `$ref:src` is read as a modifier.

## Questions for the company

- Which ANRE attestation and which quality certificate apply now (number, type, validity)?
- Which e-mail address should customers use?
- What are the working hours, and which area do you serve?
- Which recent works, with year, place and photos, may be shown?
