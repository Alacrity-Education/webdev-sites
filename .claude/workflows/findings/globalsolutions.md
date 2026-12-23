# globalsolutions

Prototype for GLOBAL SOLUTIONS SRL, Sânnicolau Mare, Timiș county. Source: https://global-solutions.ro/ (read 23 December 2026).

## Original menu and where it went

Flat, eight items. The services stand in the side column of every page and on the "Colaboratori" page.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi (with "Istoric") | `/despre-noi`, `/despre-noi#istoric` |
| Clienti | `/clienti` |
| Colaboratori ("Propunere de colaborare") | `/servicii`, conditions at `/servicii#colaborare` |
| Calitate | `/despre-noi#calitate` |
| Autorizari | `/despre-noi#autorizari` |
| Angajari | `/despre-noi#angajari`, with a link to the application form |
| Contact | `/contact`, with a link to the contact form |
| Galerie de imagini (strip under the content) | `/clienti#galerie` |
| Servicii (side column) | `/servicii`, one section for each of the four fields |

Eight items became five. "Despre noi" and "Servicii" are dropdowns; the original labels stay inside them.

## Decisions

- Contact details come from the contact page. The tax and trade register numbers come from the firm's authorisations.
- The history is headed with its years, 2003–2007. Clients are headed "de-a lungul timpului".
- Authorisations: only their scope and the year of the first one, with the request to ask for those in force.
- All photographs are cropped copies of the firm's gallery, in up to three widths, made with `add-photos.mjs`. Some are slightly brightened.
- The gallery has no captions, so the alt texts describe only what can be seen and no photograph is tied to a client.

## Open placeholders

- Current authorisations: number, date, validity (`/despre-noi#autorizari`).
- Opening hours (`/contact`).

## Questions for the firm

- Which address receives visitors now, and may we add a map point?
- Which telephone number should come first?
- Which ISCIR and electrical authorisations are in force?
- Which clients may be named today, and which works can be described with place and year?
- What happened after 2007 that belongs in the history?
- Which posts are open?
- Do you install burglar and fire alarm systems, and do you still distribute industrial equipment?
- Do you hold a quality management certificate that can be named, with its number and validity?
- In which area do you work?

## Notes for the next site

- The yellow line of the home page continues the gas pipe of the photograph. It works because the photograph keeps its own proportions (16:10) from 1200 px up and the line stands at the same percentage (61.25%). With another photograph, measure where the pipe meets the left edge again.
- A 305 px logo set in a common typeface is quicker to rebuild from the outlines of a metric-compatible font (Liberation Sans) than to trace: scale each word to the measured width and compare the two one above the other.
- Photographs with a date stamp: crop them, starting from the stamp's position.
- Rows of photographs with equal height: `flex: <width/height> 1 0` on each picture. Multiply the first number by 10 when rows may wrap: a portrait picture alone in a row has a grow factor under 1 and does not fill it.

## Share picture

`public/og.jpg` (1200 x 630) is a capture of the first screen, named in `src/utilities/siteMetadata.ts` for every page.
