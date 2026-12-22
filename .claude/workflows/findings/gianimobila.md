# gianimobila (Giani Mobila SRL, Valea Seacă, Neamț)

Built on 22 December 2026 from https://www.gianimobila.ro (Romanian only).

## Original menu and where each item went

| Original item | Here |
| --- | --- |
| Despre noi (the home page) | `/` for the first screen, rooms and shops; `/despre-noi` for the company |
| Catalog (dropdown without a page) | Dropdown "Catalog", with a page of its own, `/catalog`, first |
| Catalog: Mobilă dormitor, Mobilă bucătărie, Mobilă living, Baruri, Comode, Canapele | Same names, order and addresses |
| Servicii | `/servicii` |
| Magazine | `/magazine`, now with addresses, hours, phones and maps |
| Noutăți | `/noutati` |
| Contact | `/contact`, as the highlighted button |
| Privacy and cookie pages (not in the menu) | Footer links to the official pages |
| Floating phone button | Phone link in the header |

## Open placeholders

- Indicative prices, delivery time, advance payment, guarantee, delivery area and cost.
- Street number of the Roznov shop, photos of that shop, Sunday and holiday hours of both shops.
- Recent news with a date and a description.
- More models of chests of drawers.
- Company history, team, photos from the workshop.

## Choices

- All catalogue photos of the official site are here, linked and grouped by kind inside each room. Names of models are the company's, with Romanian letters added. Photos without a name have a plain description.
- "Since 2004" is not claimed: the year appears only in the trade register number.
- The towns in the official footer (Târgu Neamț, Piatra Neamț, Roman, Bicaz, Roznov) are repeated there as written, not called a delivery area.
- Shop hours come from the official contact page. Sunday is not published, so the page never says "closed" on Sundays.
- The contact form is not repeated; the page gives phones and e-mail, and links to the official form.
- `public/og.jpg` is a cropped copy of the photo "Mobilă living Adoro". No other photo is copied.
- The white square with coloured neighbours on the first screen comes from the logo.

## Found by the check

- "Deschidem luni" on a Saturday says that Sunday is closed. When some days have no published hours, write "următorul program publicat".
- The photo viewer offers "Întrebați despre acest model" only in the catalogue, not for photos of the shop.

## For the next site

- WordPress pages list every size of a photo in `srcset`. Reading them there gives addresses that exist, so files of 4000 px need no copy in git: link the 1536 px one.
- The `!2d` and `!3d` numbers in a Google Maps embed are not the pin: in the usual embed it lies about 0.0022 degrees further east. Load the embed in a browser and read the coordinates from its "@lat,lng" link.
- Google's map can stay out of the page until the visitor asks for it: a button swaps in the embed that the organisation already uses.
- `src/components/Photos.tsx` is a small photo viewer on `<dialog>`: arrow keys, Escape, and plain links without JavaScript.
