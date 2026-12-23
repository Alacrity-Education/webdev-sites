# nordtel

Prototype for SC Nord-Tel Construcții SRL, București. Source: http://nord-tel.ro/ (Romanian only, four pages, read on 23 December 2026).

## Original menu and where it went

Flat, same labels and order.

| Original | Here |
| --- | --- |
| Acasa | `/`: presentation and founding year in the first screen, equipment in `#dotari` |
| Servicii | `/servicii`: the eight services, in three groups |
| Proiecte | `/proiecte`: the fourteen reference works, grouped by kind |
| Contact | `/contact` |

The map on the contact page became a link to a map search for the address.

## Decisions

- Works carry no year and are headed "Lucrări de referință".
- The scope of works ("Ce am executat") is the one published for each group. Bucharest West Logistic Park has only a name, so it has no scope.
- FTTB, FTTH, Cu and FO are explained in a few words for visitors who are not from the trade.
- The name is set as text: no logo is published. The favicon is only an "N".
- Colours: dark olive and orange, both present on the company's pages. Orange is used only for the cable and small marks.
- The one photograph is a cropped copy in `public/images/` (its address is `http://` only).

## Placeholders on the pages

- `/servicii`: certificates and authorisations in force
- `/proiecte`: year and beneficiary of each work, photographs from the sites
- `/contact`: opening hours, tax number, trade register number

## Questions for the firm

- Is there a logo?
- Which certificates and authorisations are in force (type, number, validity)?
- What are the opening hours, and are faults taken outside them?
- Which works should be shown, with which years, beneficiaries and photographs?
- Which equipment is in use now?
- What is the street number of the site yard in str. Mărului?
- Should the building names be written Willbrok and Swan Office?
- What does "echipamente SR" stand for, for visitors?
- In which area does the firm take on works?

## For the next site

- First screen: `src/components/StreetSection.tsx`, two SVG drawings (from 960 px and below it) with `overflow: visible` and ground drawn far past the edges, so nothing is cropped at any width. The inner pages keep only the strip `.ground`.
- The cable is animated once for 2.5 s: wait three seconds before a screenshot.
- Overpass sits high in its line box; buttons and bars need extra space above the text.
- `public/og.jpg` is a capture of the first screen.
