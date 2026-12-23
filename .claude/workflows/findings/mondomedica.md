# mondomedica

Official website: https://www.mondomedica.ro/ (Romanian only). Page structure borrowed from armedica.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | the logo, and "Acasă" in the footer |
| Despre noi | `/despre-noi` |
| Servicii (price list, PDF) | `/servicii`: the same list with a search box; the PDF is linked |
| Rezultate ONLINE | the highlighted button, straight to the laboratory's results service |
| Calitate | `/calitate` |
| GDPR | external link to the official policy |
| Contact | `/contact` |
| Home and footer: patient brochure | `/pregatire`, in the menu as "Pregătire"; the PDF is linked |
| Footer: Formular Feedback | `/calitate`, linked PDF |
| Footer: Linkuri utile | footer. Casa de Asigurări de Sănătate Vâlcea is linked at `cas.cnas.ro/casvl` |
| Footer: Estetica medicala | left out; is this service still offered? |

The original has no groups, so the menu is flat.

## Questions for the owner

- Which opening and collection hours apply now, and on which days is blood collected?
- Which prices apply now, and in which currency? The list shown is from 6 May 2022.
- What does the asterisk after some names in the price list mean? It is not shown here.
- What do the packages (Cardio, Nutriție, post-covid 19) contain?
- What are the prices of "IgE specific venin de albină" and "TPA, antigen polipeptidic tisular"? The page says "la telefon".
- Which accreditation certificate is in force?
- How do patients get their access data for the online results, and when are results ready?
- Are any tests covered by the health insurance house?
- Is cortisol still collected at 18:00?

## Choices to check

- Test names are normalised for display and search.
- Three packages are shown: Cardio, Nutriție and post-covid 19. Which other packages should be listed?
- The six prices on the front page are taken from the list by name (`shown` in `tests.json`), so they cannot differ from it. The choice of tests is ours.
- The logo is redrawn as SVG from the largest published copy (in `images/slide-mondomedica1.jpg`). The drawing on the front page uses its ring and stripes.
- The map has no marker: it shows the area of the laboratory's own map.

## For the next site

- A logo made of straight lines and arcs is quicker to redraw by hand over an enlarged copy than to trace, and sharper.
- A price list without categories: group by letter instead of inventing departments.
- `git checkout <branch> -- src` leaves the template's files in place. List the files of both branches and pass the difference to `git rm --pathspec-from-file`.
- Open the share picture (`og:image`) itself before publishing: the checks only confirm that the file exists. Capturing a small HTML page with the site's own font is safer than converting an SVG that holds text.
