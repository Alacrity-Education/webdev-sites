# autodom

Source: https://auto-dom.ro/, read on 23 December 2026. Romanian only. `robots.txt` asks for 10 seconds between requests; the test tools keep to it.

## Original menu and where each item went

The original menu is one flat row, so this one is flat too, with the same labels and order.

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Servicii | `/servicii` |
| Galerie | `/galerie` (12 photos; others from the gallery are on `/` and `/despre-noi`) |
| Parteneri | `/parteneri` |
| Contact | `/contact` |
| First page (contact data) | `/` and `/contact` |

## Open placeholders

- Full legal name, tax code and trade register number.
- Prices and guarantee.
- Phone and hours for towing, conditions for rent a car.
- Name, hours and phone of the restaurant and the camping cabins.

## For the firm to confirm

- The first page and `contact.html` give different contact lists. We use `contact.html`, the newer one: Monday to Friday 8:00–17:00, break 12:00–13:00, closed at weekends.
- The first page also lists a second place of work, for trucks. It is not on `contact.html`, so it is not shown; visitors with trucks, trailers and farm machines are asked to phone the head of service (0744 502 562, the number both pages give) and ask where to bring the vehicle.
- One insurer from the original partner list, City Insurance, is not shown until the firm confirms it.
- Which number to call for towing, rent a car, the restaurant and the cabins: the pages give the general service numbers.

## Choices

- "Reglaj geometrie" and "Piese auto" come from the list of works on the building, in the firm's own photo `gal/big/ad06.jpg`. The other services are on `servicii.html` and `despre.html`.
- The header is the firm's sign: a blue band with the red triangle hanging from it. Colours are from the original banner, #223D8C and #CC0001. The logo is redrawn as an SVG, the lettering from Liberation Sans Bold.
- All photos are linked; the largest is 700 px wide, so none is shown much larger than that. Left out: ad01, ad07, ad15, ad18, ad19 and ad20 (another company's brand, or little to show).
- The original gives no map point, so the map link is an address search and says so.

## Links not opened by a script

Allianz-Țiriac, Uniqa and Bardi Auto do not accept automated requests. Open them by hand before a presentation.

## For the next site

- A logo that hangs below a sticky bar works with `SiteMenu`: the phone list covers its tip. Add the overhang to `scroll-padding-top`.
- `serve.mjs` on a guessed port showed another site of the batch. Ask the system for a free port first.
