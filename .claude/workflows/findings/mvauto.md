# mvauto

Source: https://mvauto.ro/. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| ITP Cluj | the "ITP Cluj" dropdown; its own text is `/itp-cluj` |
| ITP Cluj, side box: Documente necesare | `/documente-necesare` |
| ITP Cluj, side box: Tarife | `/tarife-itp-cluj` |
| Intrebari | `/intrebari` |
| Side box on every page: address, hours, telephones, bookings | the box beside each inner page, the footer, and `/contact` |

The addresses of the original pages are kept.

## Questions for the firm

- Price for each type of vehicle, the date it applies from, ways to pay?
- Is a re-check free or at a reduced price?
- Hours on Sundays and legal holidays?
- Can you send the logo and photographs of the entrance to each station?
- Which station is in Gheorgheni and which in Iris?

## Choices

- Re-checks: "gratuită sau la preț redus, întrebați la telefon".
- On Sundays and holidays the status line asks visitors to phone. It names the next opening only for today or tomorrow (`src/components/Hours.tsx`).
- `robots.txt` closes `/images/`, so nothing from it is used. The first screen is our own drawing: a wall with one open gate for each station.
- The name is set in type; the green and the gate icon are our choice.
- The two districts are named together.
- "3,5 tone" and "Str. A. V. Voievod 55" are written as published. Only the Google Maps search uses the full street name.
- Hours and prices are shown with a request to phone first.

## For the next site

- When the photo folder is closed to robots, a photo cannot be checked for people, plates and other brands. Draw the first screen instead.
- A drawing made of the page's own content (a gate that holds the telephones and hours) keeps the text at full size on a phone.
- With an "open now" line under the weekly table, show the holiday note only once.
