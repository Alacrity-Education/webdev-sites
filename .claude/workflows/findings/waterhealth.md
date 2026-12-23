# waterhealth

Water Health (S.C. WATER HEALTH S.R.L.), Cluj-Napoca: design and execution of waste water treatment systems.
Sources: https://waterhealth.ro/ro/contact.html and https://waterhealth.ro/en/contact.html, read on 23 December 2026.
Romanian and English, as in the original. robots.txt is not present, and there is no terms page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Logo (first page) | `/`, `/en` |
| RO / EN | the language link in the bar, which leads to the same page in the other language |
| "Serviciile noastre" / "Our Services" (text on the slider) | first screen of `/` and `/en`; `/servicii`, `/en/services` |
| Contact (details, map) | `/contact`, `/en/contact` |
| Contact form | a link to the company's own page, in the same language |
| Redox Water Technology logo (footer) | footer, without a link |

The original has no groups, so the menu is flat: three pages per language.

## Decisions

- Each language keeps its own published sentence: Romanian names design and execution for industrial and municipal waste water; English names process, engineering and project management for primary, secondary and tertiary treatment.
- First screen: the title on the blue of the logo, a stream photograph under it, and between them the white wave that cuts the logo. The wave appears nowhere else.
- The photographs are landscapes. They carry no caption, so nobody takes them for works of the company. They are linked, 940 px wide, and are not shown wider than 1184 px.
- The logo is redrawn as SVG: the mark from its geometry, the letters from two open typefaces (Montserrat, Mulish) fitted to the original, with the leg of the R drawn by hand.
- The map (`public/harta.svg`) is drawn from OpenStreetMap data (ODbL, credited) around the point of the company's own map, at number 125. It is labelled that way.
- The director's name is written as the company publishes it.

## Placeholders and questions for the company

- Which works may be shown, with photographs?
- Which technologies and equipment do you use now?
- When was the company founded, and which authorisations does it hold?
- What are the opening hours?
- What are the tax number and the trade register number?
- Do both service descriptions, Romanian and English, apply in full?
- How should the relation with Redox Water Technology be described?
- How is the director's name written with diacritics?
- Which entrance is number 125A, for the map?

## For the next site

- `Contact` in `src/blocks/RenderBlocks.tsx`: a map drawn at a fixed scale (1 px = 1 m) behind a window that crops it. The labels are HTML over the picture, so they keep their size on a phone. Test the window at every height: on a low one the sheet moves up, or names near the edge are cut.
- `src/components/Wave.tsx`: a cut between a flat colour and a photograph. The drawing also repeats the colour above the cut, otherwise the straight edge of the photograph shows through.
- `serve.mjs`: ask the system for a free port and compare the page title before testing.
