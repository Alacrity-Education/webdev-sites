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
- Phone and hours for towing and rent a car.
- Name, hours and phone of the restaurant and the camping cabins.

## Choices

- "Reglaj geometrie" and "Piese auto" come from the sign on the building; the other services from `servicii.html` and `despre.html`.
- The header is the firm's sign: a blue band with the red triangle hanging from it. Colours are from the original banner, #223D8C and #CC0001. The logo is redrawn as an SVG, the lettering from Liberation Sans Bold.
- All photos are linked and shown near their own size.
- The map link is an address search and says so.
- People are shown by role, without names. No phone number is given for towing, rent a car, restaurant and lodging: "Telefon: de completat".

## Links not opened by a script

Allianz-Țiriac, Uniqa and Bardi Auto do not accept automated requests. Open them by hand before a presentation.

## For the next site

- A logo that hangs below a sticky bar works with `SiteMenu`: the phone list covers its tip. Add the overhang to `scroll-padding-top`.
- `serve.mjs` on a guessed port showed another site of the batch. Ask the system for a free port first.

## Questions for the company

- Which number should visitors call for towing, rent a car, the restaurant and the cabins?
- Where should trucks, trailers and farm machines be brought?
- Which insurers should the partner page list?
- Are the restaurant and the cabins open now, and under which name?
