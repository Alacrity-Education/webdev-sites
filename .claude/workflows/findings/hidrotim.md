# hidrotim (HIDROTIM SA, hydromechanical equipment, Timișoara)

Source: https://hidrotim.ro/ (four pages in Romanian, four in English), read on 23 December 2026.
Photos: 14 linked from there. Changed copies in git: the logo, redrawn as SVG
from the firm's own files (`public/images/logo-hidrotim*.svg`, `public/favicon.svg`).

## Original menu and where each item went

Flat in the original, so flat here: same names and order.

| Original (RO / EN) | Here |
| --- | --- |
| Home / Home | `/`, `/en` |
| Despre noi / About us | `/despre-noi`, `/en/about-us`: history, then the five fields (`#domenii`, `#fields`) |
| Realizari / Achievements | `/realizari`, `/en/achievements`: Danube, canals, Olt, other rivers, power stations, export |
| Contactati-ne / Contact us | `/contact`, `/en/contact-us` |
| Romana, English | switch in the header; it leads to the same page in the other language |

## Placeholders

- Working hours (contact page, both languages).
- Tax number and trade register number (contact page, both languages).

## Questions for the owner

- What are the working hours?
- Which ISO certificates are in force, with number and date?
- What is the tonnage of the equipment designed for Porțile de Fier I, in total and for each side?
- Who are the current contacts for offers and for technical questions?
- Which works are newer, and in which years were the listed ones done? Are there photographs of them?
- What do the wind units cover?
- Which equipment do the photographs without a caption show, and where?
- How should the places abroad be spelled (Donetk, Pescov, Ufaleiski, Vafreghan, Las Camariacos, Ghezende)?
- Is the list of countries for export complete?

## Choices

- Places abroad are spelled as published. The plant on the Olt is written Strejești.
- The eight plants on the lower Olt and the equipment designed for them come from the English page and stand in both languages.
- Management names, the tonnage of Porțile de Fier I and the photo of the building are left out until confirmed.
- Photos without a caption in the original have none here; their alt texts say only what is visible.
- The English list of equipment has "Lock gates" for "Porți", after "porți de ecluză" on the About page.
- The map link searches for the address, and its label says so.

## Technical notes

- `src/blocks/Dam.tsx`: first screen, a section through a dam with a radial gate, the subject of the firm's logo.
  The reservoir, tailwater and ground run 3000 units past the drawing and the section clips them, so the drawing
  meets both edges of any screen. From 1180 px the title stands inside the water; its position repeats the water level
  from the drawing, as a share of the height.
- `Olt` in `src/blocks/Inner.tsx`: one step for each power plant, coloured by sector.
- `PhotoRow` in `src/components/Photo.tsx`: photos of different shapes at one height, never larger than the original.
- Plain CSS and two root layouts, taken from the structure of an earlier two-language site. Menu breakpoint: 1024 px.
- Type: Geologica, one variable font with ș and ț.
