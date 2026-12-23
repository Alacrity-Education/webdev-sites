# mediatrans

Redesign prototype for SC MEDIA TRANS SRL, Galați: fuel station with car wash, shop, tyre service and carpet washing.
Source: https://media-trans.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

Flat menu of five items, no dropdowns. Same order and labels, with diacritics added.

| Original | Here |
| --- | --- |
| Acasa | `/` (also "Despre noi", the trade mark and the fuel text under "Promotii") |
| Statie carburanti | `/statie-carburanti` (a picture page; text here comes from the home page) |
| Spalatorie | `/spalatorie` (the whole text, six services) |
| Comercializare produse | `/comercializare-produse` (a picture page; text here comes from the home page) |
| Contact | `/contact` |

## Open placeholders (boxes marked "De completat")

- opening hours of the station, car wash, shop and café
- fuel types, today's prices, service prices, ways to pay
- product list and brands
- logo: the name is set in type, because no logo was read
- photos: see below

## To ask the firm

- The car wash text dates from 8 November 2013. The durations (4–5 hours and 2–3 hours) stand next to a request to phone first, and only on the inner page.
- Is everything (car wash, tyre service, carpets, shop, café) at Drumul de Centură nr. 67? The site names one work point only.
- The home page names tyre service, truck and carpet washing in one sentence; nothing more is published about them.
- 0236 410 038 is a telephone number on the home page and stands in the fax field on "Contact". Here: "Telefon / fax".
- The trade mark: registered at OSIM on 10 February 2011, certificate no. 114766. No renewal date is published, so the text gives only the registration.
- The home page lists "solid, liquid and gaseous fuels" as field of activity; that is not a list of what the pumps sell.

## Choices

- `robots.txt` leaves the pages open and closes `/images/`, `/media/` and `/templates/`, where every picture is. No picture was fetched or linked; all drawings are ours.
- Colours: `#0299DC` (the name) and `#383838` (the header) from the original page. `#0369A1` is the darker blue for text and buttons. Amber appears only in drawings.
- `CarZone` in `src/components/Drawings.tsx`: one car drawn six times, blue on the part that is cleaned. It explains the services without photos.
- `public/harta.svg` is drawn from OpenStreetMap data, which has the station at Strada Drumul de Centură 67, 37 m from the marker on the firm's own contact map. Keep the credit line.
- The "seven steps" of the exterior wash are only counted in the original, not listed as seven. The list here is not numbered and starts with "Cuprinde:", so its eight points do not read as the seven steps.

## For the next site

- Five short menu items, a wide wordmark and a phone button need 1100 px, not 1024 px.
- When a site's picture folder is closed to robots, a small set of vector drawings with shared CSS classes gives every page a first screen.
- A forecourt drawn past the right edge (`overflow: visible` in a section with `overflow: clip`) fills every screen width with one SVG.
