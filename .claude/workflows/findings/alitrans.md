# alitrans

Source: https://alitrans.ro/ (Romanian only).
The timetable, prices and figures are dated 1 July 2015. That date stands in their headings, with a request to phone above the times and prices.
There is no "next departure" or "today" mark on this timetable.

## Original menu and where each item went

The menu is flat: seven items, no groups.

| Original | Here |
| --- | --- |
| Pagina Principala | `/`, with head office, phones and Facebook under `/#contact` (the "Contact" button) |
| Transport local | `/transport-local`: timetable, tickets, vehicles, bus station |
| ITP | `/itp` |
| Taxi | `/taxi` |
| Autocare | `/autocare` |
| Transport marfuri | `/transport-marfuri` |
| Galerie Foto | `/galerie-foto`: 32 of the 139 photos, and a link to the official gallery for the rest |

The suggestions form became a phone and e-mail line in the contact section.

## Timetable

`content/routes.ts` holds the 17 departures and 17 returns of the official table. Only the order of the returns changed (06:00 first);
departure and arrival stay paired. Question for the company: when does the 14:30 trip from Ulmu arrive? The page asks people to phone.

## Open placeholders

Bus station address, ticket office hours, stops, days of operation; routes and timetable of the local transport inside the town; validity of the 2 lei ticket and the 60 lei pass (shown under town transport); opening hours of the head office
and of the taxi dispatch; taxi fares; coach hire and freight rates and a phone of their own; address of the inspection station.

## Choices and questions for the company

- Town transport (vehicles, fares) and county routes (the timetable) are kept apart.
- How many vehicles are in use today? Shown: 16 buses, 4 minibuses and 46 taxis, with their date.
- The experience ("over 18 years") is quoted with its date; no founding year is worked out from it.

## Photos and look

- All photos are linked; the largest is 118 KB and none is wider than 800 px, so no picture fills the screen.
- Is the low building with a canopy the bus station? It is described, not named.
- Does the company have a logo file? The name is set in wide capitals like the lettering on the buses; red comes from the banner and the red bus,
  yellow and the chequered band from the taxis (used only beside the taxi number).

## For the next site

- A CSS rule for all cells of a row can undo the colour of one special cell further up: look at the first cell in a screenshot.
- `magick page.png -crop` needs `+repage` first after `+append`, or it returns one piece.
