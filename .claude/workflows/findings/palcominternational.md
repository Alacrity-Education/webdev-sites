# palcominternational (Palcom International S.A., Focșani)

Built on 23 December 2026 from https://palcominternational.ro/ (Romanian only).

## Original menu and where each item went

A flat menu of five items, so it stays flat here.

| Original item | Here |
| --- | --- |
| Prima Pagina | `/`, "Prima pagină" |
| Inchirieri Spatii Comerciale | `/inchirieri-spatii-comerciale`, with all six photos |
| Transport de marfuri | `/transport-de-marfuri`, with its photo |
| Contact | `/contact`, the highlighted button; the same details stand on the home page |
| Harta site | the list of pages in the footer, under the same heading |

## Open placeholders

- Spaces for rent: address, area, facilities and rent of each, and what is free now.
- Transport: countries served, types of lorry, tariffs.
- Company: working hours, tax ID, trade register number.

## Choices

- The source carries the year 2010. The photos, the 20-tonne figure and the routes stand beside that year and a request to phone.
- The contact details stand beside the same year and the date they were read (`note` of the `contact` block).
- The source gives no addresses for the photographed spaces, so the pages say so. Captions describe only what is visible.
- Str. Republicii nr. 45 is the contact address, not presented as a space for rent. The map link opens the point that OpenStreetMap has for this number.
- The subjects and fields of the contact form became three e-mail links that open a message with the subject and the questions already in it (`Contact` in `src/components/Blocks.tsx`).
- The only lorry photo carries another company's name ("5 Star"), so it is not shown. Ask for a photo of one of the company's own lorries.
- `public/logo.svg` is the figure of the company's logo, redrawn. The name beside it is set in the site's typeface.
- The photos are linked and are shown at about their own size, 380 px, three in a row.
- The first screen is a drawing (`src/components/Street.tsx`): the tiled eave, small canopies and shop windows come from the company's photos. The eave returns under the title of each inner page.

## For the next site

- When all photos are small, a drawing fills the first screen better than an enlarged photo.
- A wide drawing that must keep its height on phones and on very wide screens: give the SVG `width: max(100%, height × ratio)`, centre it in a box with `overflow: hidden`, and draw past both ends of the `viewBox`.
- Look at the 404 page on a tall screen: with little content the footer needs `min-height: 100vh` on the body to reach the bottom.
- Check that the preview port is free before starting `serve.mjs`, then check the page title.
