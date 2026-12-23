# sosan (road freight, Baia Mare)

Source: https://sosan.ro/ (home page and `product_ro.html`), read on 23 December 2026. Romanian only.

## Original menu and where each item went

The original menu is flat. The order is kept; the labels are in Romanian, like the text.

| Original item | Here |
| --- | --- |
| home | Acasă (`/`), with the address, phone, fax and e-mail also in every footer |
| products | Servicii (`/servicii`); the paragraph about the firm's aims is on `/despre-noi` |
| about | Despre noi (`/despre-noi`) |
| contact | Contact (`/contact`): phone, e-mail with a prepared message, address. No form, because there is no server behind the prototype |
| news | No page yet. Add one when the firm has news to publish |

## Placeholders

- Vehicles and their capacity, countries and routes, goods accepted (`/servicii`).
- What the forwarding service includes (`/servicii`).
- Registration data, licences, photos of the firm's own vehicles (`/despre-noi`).
- Opening hours (`/contact`).

## Questions for the owner

- Which address, phone, fax and e-mail apply now?
- Which details do you need from a customer to make an offer? The list in `content/company.ts` is our suggestion.
- Do you have photos of your own vehicles?

## Decisions and lessons

- The lorry on the first screen is our own drawing. The trailer is an HTML box that holds the title, so the text stays real text; below 900 px the lorry is seen from behind (`src/components/Rig.tsx`).
- The two lorry pictures of the source show a manufacturer's brand, so they are not used.
- The logo was redrawn as SVG from the published one: navy lettering #070567, disc #2172A1 and #ADD0E5. Its two crossing lines are the motif of the section grid.
- Four short menu items fit from 1024 px, so the breakpoint in `site-menu.css` is 1024 px.
- A margin on the last child of a box collapses out of it: the drawing's wheels are placed from the bottom of the box, so it uses padding.
- With a phone button and the menu button in the header, a wide logo needs `min(200px, 100vw - 226px)` on phones.
- The disc and lines beside a page title need 900 px. Below that the lines ran behind the text, so the title stands on the plain colour.
