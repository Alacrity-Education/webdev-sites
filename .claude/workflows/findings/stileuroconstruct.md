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
| Romana / English / Deutsch | Romanian only: the English and German entries lead to the Romanian text |

## Open placeholders

- Office hours.
- Start and end year of each work. No page gives them; one photo of the sorting station (`7_2.JPG`) carries the camera date 19 October 2006.
- Current number of employees (the site gives 32, with no date) and the list of equipment with models and capacity.

## Notes

- Left off the pages: the number of employees, the activity code (CAEN 4521, from an older classification) and "lucrare in curs de derulare" for the winery, all undated. Because of the last one, no page calls the works finished.
- The site is dated 2010 in its footer. Phones and address should be confirmed with the firm.
- Spelling follows the official names: Pâncota, Sânnicolau Mare, str. Ilarie Chendi (the contact page writes "Chandi").
- The three warehouse areas for Manitoba Tex are separate: stage II 4.400 mp, stage III 5.100 mp, an annex of 800 mp.
- No terms page. The footer has only a copyright line.
- All 24 project photos are linked, 800 x 600, 50 to 165 KB. Their names are case-sensitive: `.JPG`, except `5_1.jpg` and `4_3.jpg`.
- The first picture is a changed copy of `9_2.JPG` with the sky removed, so that the crane stands on the pale green of the page. A plain blue sky can be modelled as a smooth surface and subtracted; the thin boom kept clean edges.
- The logo is redrawn as SVG: a globe cut by lines into an S.
- The data of a work (client, town, duration, area, photos) is only in its page file. The home page, the list and the footer read it from there.
- Code started from the `arnold` branch. New: `Projects`, `Call`, `ProjectHead`.
