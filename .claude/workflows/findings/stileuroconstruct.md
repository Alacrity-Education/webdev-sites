# stileuroconstruct

Redesign prototype for STIL EURO CONSTRUCT SRL, construction company, Arad. Source: https://www.stileuroconstruct.ro/ (Romanian).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (one picture, short text, three projects) | `/`: what the firm builds, the same three projects, services, equipment, contact |
| Companie | `/companie` |
| Servicii | `/servicii`: the published sentence as five services, each with links to projects whose description names that work |
| Proiecte, with a side list Arad / Pancota / Sanicolaul Mare | dropdown "Proiecte": all projects, then the works grouped under the three towns. `/proiecte` has one section for each town, and every work has its own page |
| Contact | `/contact`: phones and e-mail, address, link to the street on the map |
| Romana / English / Deutsch | Romanian only |

## Questions for the firm

- Office hours?
- Start and end year of each work?
- Current number of employees, and the list of equipment with models and capacity?
- Are the phones and the address up to date?

## Choices

- The works are presented without calling them finished.
- Spelling of names: Pâncota, Sânnicolau Mare, str. Ilarie Chendi.
- The three warehouse areas for Manitoba Tex are separate: stage II 4.400 mp, stage III 5.100 mp, an annex of 800 mp.
- All 24 project photos are linked, 800 x 600, 50 to 165 KB. Their names are case-sensitive: `.JPG`, except `5_1.jpg` and `4_3.jpg`.
- The first picture is a changed copy of `9_2.JPG` with the sky removed, so that the crane stands on the pale green of the page. A plain blue sky can be modelled as a smooth surface and subtracted; the thin boom kept clean edges.
- The logo is redrawn as SVG: a globe cut by lines into an S.
- The data of a work (client, town, duration, area, photos) is only in its page file. The home page, the list and the footer read it from there.
- Code started from the `arnold` branch. New: `Projects`, `Call`, `ProjectHead`.
