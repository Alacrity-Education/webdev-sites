# apoteca

Official website: https://apoteca.ro/ (read 23 December 2026, Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` (logo, footer) |
| Despre noi | `/despre-noi` |
| Produse si servicii: Produse si servicii | `/produse-si-servicii`, with one menu entry for each part of the page |
| Produse si servicii: Oferta produse | link to `https://apoteca.ro/produse/lista.php`, in the menu and as the highlighted button |
| Contact: Date contact | `/contact` |
| Contact: Cariere: Posturi vacante | `/posturi-vacante` |
| Anunturi | `/anunturi` |
| Footer: Livrare la domiciliu | `/produse-si-servicii#livrare` |
| Footer: Lista de preturi | the same product list |

## Questions for the owner

- How does home delivery work: area, cost, hours, how to order? (placeholder on the page)
- Which opening hours apply now, and on legal holidays?
- Is the Dumbrava point open? Its address, hours and phone?
- Are the skin test and the two scales available now, and at which prices?
- Are the two posts still open, and how does one apply?
- Is there a larger photo of the pharmacy, and photos of the inside?

## Choices to check

- No "open now": the page shows the week and asks visitors to phone first.
- The number of employees is left out.
- "O.T.C." is written "Medicamente fără prescripție (OTC)".
- The first screen is our own drawing (`src/components/Storefront.tsx`), made after the photo of the front. The photo is linked and shown at its own size, 373 px.
- The logo was redrawn as strokes over the published one; the wordmark is dark green so that it can be read on white.

## For the next site

- The code started from armedica, with fewer blocks and a smaller `src/data/site.ts`. There, a link to a missing page or section stops the build.
- The product list opens by first letter through `lista.php?currentpage=1&litera=A`. The `letters` block links to it; the search form stays on the official website.
- `measure` shows what a device measures beside its programmes and prices; `job` shows a vacancy.
