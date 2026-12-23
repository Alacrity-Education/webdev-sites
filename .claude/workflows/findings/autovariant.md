# autovariant

Source: https://autovariant.ro/. Romanian only.

## Original menu and where each item went

The original is one page, so the menu here is flat.

| Original section | Here |
| --- | --- |
| Company text (tyres, rims, services, guarantee) | `/anvelope-si-jante`, and a short section on `/` |
| Geometrie direcție, with the three angles | `/geometrie-roti` (`#cadere`, `#fuga`, `#convergenta`) |
| Geometry and workshop prices | `/preturi#geometrie`, `/preturi#atelier`; the geometry list is also on `/` |
| The two work points | `/contact#ion-mihalache`, `/contact#petricani`; also on `/`, in the header and in the footer |
| Manoperă mecanică | `/preturi#manopera`, all 28 rows, grouped by kind of work |

## Questions for the firm

- Which tyre and rim makes are sold, at what prices, and how long does an order take?
- What do balancing, straightening rims, fitting, nitrogen and freon cost?
- Tax number, registered office and ways to pay?
- From what date do the prices and hours apply?
- Can you send photographs of the two work points?
- How should the number of the Petricani address be written?

## Choices

- The menu follows the order of the text.
- The Petricani address follows the contact block.
- Each work point keeps the e-mail address listed under it.
- "Geometrie 3D" and freon are listed for Ion Mihalache, "Geometrie direcție" for Petricani, so they have separate rows in the services table.
- The three-year guarantee is quoted in the firm's words.
- "Prețurile conțin TVA" stands under the geometry and workshop list, as published.
- Hours and prices are shown with a request to phone first.
- The logo is traced, without the slogan. The angle drawings are ours (`src/components/Drawings.tsx`).

## For the next site

- A drawing that moves once on loading starts again whenever `display: none` is lifted, also during a full-page screenshot. Hide the second version with `visibility: hidden` and `position: absolute`.
- A dithered GIF logo traces well with one mask per colour: blur a little, enlarge 12 times, threshold, `potrace`. Thin lines need less blur than letters.
- Two phone numbers fit beside five short menu items from 1120 px; below that they get a row of their own under the logo.
- Captions for a drawing belong in HTML, not in the SVG: they keep their size on a phone.
- With hours in three rows (Monday to Friday, Saturday, Sunday), `todayInWeek` still works: row = max(0, day - 4).
