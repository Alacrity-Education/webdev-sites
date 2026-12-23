# mediatrans

Prototype for SC MEDIA TRANS SRL, Galați: fuel station with car wash, shop, tyre service and carpet washing.
Source: https://media-trans.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

Flat menu of five items, no dropdowns. Same order and labels.

| Original | Here |
| --- | --- |
| Acasa | `/` (also "Despre noi", the trade mark and the fuel text under "Promotii") |
| Statie carburanti | `/statie-carburanti` (text from the home page) |
| Spalatorie | `/spalatorie` (the whole text, six services) |
| Comercializare produse | `/comercializare-produse` (text from the home page) |
| Contact | `/contact` |

## Questions for the firm (boxes marked "De completat")

- What are the opening hours of the station, car wash, shop and café?
- Which fuel types do the pumps sell, what are today's prices and the service prices, and how can one pay?
- Which products and brands are sold?
- Can the firm send its logo and photos? The name is set in type.
- How long do the car wash services take? The durations stand next to a request to phone first, and only on the inner page.
- Is everything (car wash, tyre service, carpets, shop, café) at Drumul de Centură nr. 67?
- What do the tyre service, truck washing and carpet washing include?
- Is 0236 410 038 a telephone or a fax number? Here: "Telefon / fax".
- What is the present state of the trade mark (OSIM, certificate no. 114766)? The text gives the registration.

## Choices

- `robots.txt` leaves the pages open and closes `/images/`, `/media/` and `/templates/`, where every picture is. No picture was fetched or linked; all drawings are ours.
- Colours: `#0299DC` (the name) and `#383838` (the header) from the original page. `#0369A1` is the darker blue for text and buttons. Amber appears only in drawings.
- `CarZone` in `src/components/Drawings.tsx`: one car drawn six times, blue on the part that is cleaned. It explains the services without photos.
- `public/harta.svg` is drawn from OpenStreetMap data, which has the station at Strada Drumul de Centură 67, 37 m from the marker on the firm's own contact map. Keep the credit line.
- The list of the exterior wash is not numbered and starts with "Cuprinde:".

## For the next site

- Five short menu items, a wide wordmark and a phone button need 1100 px, not 1024 px.
- When a site's picture folder is closed to robots, a small set of vector drawings with shared CSS classes gives every page a first screen.
- A forecourt drawn past the right edge (`overflow: visible` in a section with `overflow: clip`) fills every screen width with one SVG.
