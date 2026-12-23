# mcglsystem (MCGL System, Vlăhița)

Source: https://mcglsystem.ro/, read on 23 December 2026. Four pages, Romanian only.

## Original menu (flat, no groups) and where it went

| Original | Here |
| --- | --- |
| Despre noi (also the first page) | `/despre-noi`; the summary is on `/` |
| Produse | `/produse` |
| Servicii | `/servicii` |
| Contact | `/contact` |

The contact form is not copied. `/contact#oferta` opens an e-mail with the same fields and links to the form on the official site.

## Choices

- Code skeleton from `site/agrimex`; menu from `parts/`. Own blocks: `Brands`, `Range`, `Works`, `Industries`, `Contact`.
- The name is set as text in a serif (Gelasio, same widths as Georgia). Colour: the company's teal, darkened for text.
- Motif: signs from circuit diagrams, an outlined triangle for compressed air, a filled one for oil, a diode for electronics.
- All photos are linked. They have a white ground, so `mix-blend-mode: multiply` sets them on the tinted first screen without a cut-out.
- Brands follow the pages "Produse" and "Despre noi", import countries the products page. Every brand list stands with a request to phone.

## Placeholders

Opening hours; photos of the workshop, team and work; catalogue, codes and delivery terms; service area, response time, rates and warranty.

## For the next site

- Brave started directly with `--headless --screenshot` can hang. Use `tools/shot.mjs` or `launch()` from `tools/lib.mjs`; a share image can be drawn on a page of the served site, which already has the fonts.

## Questions for the company

- Which brands are on offer today, and from which countries do parts come?
- What are the opening hours?
- Which phone numbers and contact persons are current?
- Which area is served, how fast, and with what warranty?
- Are there photos of the workshop, the team and finished work?
- How do you prefer to receive requests for an offer?
