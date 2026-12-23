# autovariant

Source: https://autovariant.ro/, read on 23 December 2026. Romanian only. One page; https://www.anvelopenoi.ro/ shows the same page.

## Original menu and where each item went

The original is one long page without a menu, so the menu here is flat. It follows the order of the text.

| Original section | Here |
| --- | --- |
| Company text (tyres, rims, services, guarantee) | `/anvelope-si-jante`, and a short section on `/` |
| Geometrie direcție, with the three angles | `/geometrie-roti` (`#cadere`, `#fuga`, `#convergenta`) |
| Geometry and workshop prices | `/preturi#geometrie`, `/preturi#atelier`; the geometry list is also on `/` |
| The two work points | `/contact#ion-mihalache`, `/contact#petricani`; also on `/`, in the header and in the footer |
| Manoperă mecanică | `/preturi#manopera`, all 28 rows, grouped by kind of work |

## Open placeholders

- Tyre and rim makes, prices and delivery time.
- Prices for balancing, straightening rims, fitting, nitrogen, freon.
- Tax number, registered office, ways to pay.
- The date of the prices and hours. Until the firm gives one, every list asks the visitor to phone first.
- Photographs: the firm shows none, so the first screen is a drawing.

## Choices

- Petricani is "nr. 24" in the contact block and "nr. 24 B" in the introduction. The contact block is used; `/contact` mentions the other form.
- Each work point keeps the e-mail address the firm lists under it; the two are on different domains.
- "Geometrie 3D" is listed only for Ion Mihalache and "Geometrie direcție" only for Petricani, so they have separate rows in the services table. Freon is listed only for Ion Mihalache.
- The three-year guarantee is quoted in the firm's words. "Cei mai cunoscuți" and "fără concurență" are left out.
- "Prețurile conțin TVA" stands under the geometry and workshop list; the labour table has no such line, and none was added.
- The logo is traced from the published GIF, without the slogan and the ® sign, which cannot be read at header size.
- The six diagrams are replaced by our own drawings of the same three angles (`src/components/Drawings.tsx`), with Romanian captions.

## For the next site

- A drawing that moves once on loading starts again whenever `display: none` is lifted, also during a full-page screenshot. Hide the second version with `visibility: hidden` and `position: absolute`.
- A dithered GIF logo traces well with one mask per colour: blur a little, enlarge 12 times, threshold, `potrace`. Thin lines need less blur than letters.
- Two phone numbers fit beside five short menu items from 1120 px; below that they get a row of their own under the logo.
- Captions for a drawing belong in HTML, not in the SVG: they keep their size on a phone.
- With hours in three rows (Monday to Friday, Saturday, Sunday), `todayInWeek` still works: row = max(0, day - 4).
