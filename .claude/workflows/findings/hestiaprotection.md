# hestiaprotection

Source: https://www.hestiaprotection.ro/ (Romanian and English), read on 23 December 2026.

## Original menu and where each item went

Seven items in one row, in the same order here. The side list "Servicii oferite", on the original pages, became the dropdown "Servicii", in the same order, under three headings.

| Original | Here (Romanian, English) |
| --- | --- |
| Acasa | `/`, `/en` |
| Despre noi | `/despre-noi`, `/en/about-us` |
| Servicii | `/servicii`, `/en/services`: first link of the dropdown |
| Side list, 11 services | one page each under `/servicii/` and `/en/services/` |
| Portofoliu | `/portofoliu`, `/en/portfolio`: all 19 entries, original order |
| Recomandari | `/recomandari`, `/en/recommendations` |
| De ce HESTIA? | `/de-ce-hestia`, `/en/why-us` |
| Contact | `/contact`, `/en/contact` |
| Prezentarea serviciilor (window opened from the home page) | `/prezentarea-serviciilor`, `/en/service-presentation`: in the dropdown and on the home page |
| Romana, English | switch in the bar, leads to the same page in the other language |
| Partener SVT Brandschutz, cookie page | links in the footer |

## Questions for the company

- What are the office address and the opening hours (`/contact`)?
- Which licences and certificates may be shown, with number and validity (`/despre-noi`)?
- Which systems of the presentation have a Romanian approval in force today (`/prezentarea-serviciilor`)?
- Which recent projects may be added, with year, and what was done at ProLogis Bolintin (`/portofoliu`)?
- May the Siemens letter be linked, and which project does it cover (`/recomandari`)?
- Which area is served?

## Choices

- Fire resistance figures are shown as published, with the request to ask for the documents in force.
- Service pages list the matching systems of the presentation and the projects of the portfolio where the same work is named.
- Letters are linked, not copied, and the people who signed them are not named. The Nuclearelectrica letter is described by its subject, the svt PYRO-SAFE material.
- The films are links to YouTube.
- Not used: insurance savings and superlatives.

## Pictures

- All linked from the company's site: 11 drawings and photos of services (up to 405 px), the numbered building (638 px) and its 26 small drawings. None is shown larger than its own size.
- The mark is redrawn by hand over an enlarged copy of the banner (`src/components/Logo.tsx`).
- The first screen is our own drawing: a wall in section with three sealed openings (`src/components/WallDrawing.tsx`).

## For the next site

- A drawing that must stay whole at every width and still run to the edges: `preserveAspectRatio="… meet"`, shapes drawn far beyond the `viewBox`, `overflow: visible` and `clip-path: inset(0)`.
- `Building.tsx`: spots over a numbered picture, linked with the rows of a list. The list holds the same text, so the spots are hidden from keyboards and screen readers. A tap anywhere on the picture picks the nearest number, because the numbers are only 14 px wide on a phone.
- One JSON file with both languages for each repeated item (`services.json`, `systems.json`, `projects.json`), and pages made from it.
- `src/app/(ro)`, `src/app/(en)/en/[[...slug]]` and `global-not-found.tsx`, all using `Shell.tsx`.
- The code comes from `scorpionsecurity`; blocks, colours, font and order are new. No text or picture was taken over.
