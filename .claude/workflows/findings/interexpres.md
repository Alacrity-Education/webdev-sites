# interexpres

Source: https://inter-expres.ro/ (Romanian only, five pages), read on 23 December 2026. `robots.txt` allows the pages and
excludes several folders, among them `/images/`; no `Crawl-delay`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi (home) | `/` |
| Servicii oferite (page and group) | dropdown; its own page is the first entry, "Toate serviciile", `/servicii` |
| Servicii oferite > Transport intern si international | `/transport` |
| Servicii oferite > Vanzare piese auto | `/piese-auto`, with `#en-gross` and `#magazin` |
| Contact | `/contact`, the button in the bar |

## Choices

- Starting years: wholesale parts 1991, retail 1998, road transport 2000. The slogan "din 1991" belongs to the company as a whole.
- Wholesale makes: ARO, Raba, Saviem and tractor, from the services and parts pages.
- Hours always stand beside a request to phone first; no number of suppliers is given.

## Photos and look

- The logo and all photos are in `/images/`, which `robots.txt` excludes, so they were not opened, linked or copied.
  The name is set as text and all pictures are our own drawings (`src/components/Drawings.tsx`).
- Petrol and orange are our choice, not the logo's. Motif: one thick line, the road under the truck and the shelf under the parts.
- The title on the front page is real text on the side of a drawn trailer. Below 860 px the cab goes away and the trailer runs off the right edge.
- `public/brand/inter-expres-camion.png` is a screenshot of that drawing.

## For the next site

- "Transport de marfă și piese auto" reads as if the company transports car parts. With two trades in one title, use two verbs.
- A global `svg { width: 100% }` also enlarges the arrow in `SiteMenu`, and `menu-test.mjs` does not notice. Limit such rules to your own drawings.
- "en-gross" breaks after the hyphen on phones: wrap it in a `nowrap` span.

## Questions for the company

- Which makes and suppliers does the parts business have today, and what are the conditions for wholesale orders?
- Transport: which countries are served, which e-mail is for quotes, what are the address and hours of the department, and which transport licences apply?
- What are the company e-mail, the street of the registered office and the tax code?
- Can the company send its logo and photos?
