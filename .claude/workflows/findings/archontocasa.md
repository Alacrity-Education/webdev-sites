# archontocasa (Archonto Casa SRL, Bucharest East Logistic Center, București)

Built on 23 December 2026 for https://archonto-casa.ro/ (Romanian and English).

## Original menu and where each item went

The original menu is flat, with the same six pages in both languages. Order and labels are kept.

| Original item | Romanian | English |
| --- | --- | --- |
| home | `/` | `/en` |
| compartimentare interioara | `/compartimentare` | `/en/compartments` |
| date tehnice | `/date-tehnice` | `/en/technical-data` |
| galerie foto | `/galerie` | `/en/gallery` |
| localizare | `/localizare` | `/en/location` |
| contact | `/contact`, the highlighted button | `/en/contact` |
| english / romana | "EN" / "RO" in the bar, leads to the same page | the same |

The message form stays where it is: the contact page links to it.

## Placeholders and questions for the company

- Which compartments are free now, at what rent, and which part is for sale, at what price?
- What office area belongs to each compartment?
- Office hours?
- Which figure is the total floor area of the building? The site shows the built area, approx. 16.000 m².
- Which tram and bus lines serve gates 3 and 4 today?
- Does the racking in the interior photos stay in the space?

## Choices

- The hall plan (`src/components/Plan.tsx`) follows the published ground-floor plan: 15 bays, two rows. Visitors choose compartments; the total area and the names go into an e-mail. It promises nothing about availability.
- The section drawing (`src/components/Profile.tsx`) uses the four published heights. Upwards it is to scale, sideways it is not.
- All photos, plans and maps are linked. `public/og.jpg` is the only changed copy (photo cropped beside the name). The cube of the logo is redrawn as SVG.
- Two gallery pictures are computer images of the project; they stand in a group of their own that says so.
- The map link searches for the street address of Gate 3; the hall itself is inside the platform.

## For the next site

- Two languages with one set of components: `src/site/routes.tsx` makes the three exports of a catch-all route for a language, `src/site/Document.tsx` is the shared `<html>`, and pages share a `key` that the language switch follows.
- Pictures carry `alt` and `altEn` in one media file; the page reader swaps them.
- A single building divided into units: a plan with buttons replaces a table and works on phones, if the unit names are short.
- `object-fit: cover` cuts logos that sit in the corner of a picture. Show such pictures in their own proportions.
- When a unit is dropped from a drawing on phones, put it in the legend.
