# alitrans

Source: https://alitrans.ro/ (Romanian only), read on 22 December 2026. There is no `robots.txt` (404), no terms page and no copyright notice.
Every official page gives 1 July 2015 as its date; the site repeats that date beside every price, timetable and figure.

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
departure and arrival stay paired. The Ulmu return 14:30 to 18:00 takes much longer than the others: shown as published, with a note.

## Open placeholders

Bus station address, ticket office hours, stops, days of operation; routes and timetable of the local transport inside the town; what the 2 lei ticket and the 60 lei pass cover; opening hours of the head office
and of the taxi dispatch; taxi fares; coach hire and freight rates and a phone of their own; address of the inspection station.

## Choices between official pages

- The local transport page covers two things: transport for the people of Călărași (vehicles) and county routes run under route licences (the timetable). The site keeps them apart.
- Local vehicles: "over 20" on the home page, 16 buses and 4 minibuses on the local transport page. The specific page is used.
- Taxis: "over 40" on the home page, 46 with a breakdown on the taxi page. The specific page is used.
- The experience ("over 18 years") is quoted with its date; no founding year is worked out from it.

## Photos and look

- All photos are linked; the largest is 118 KB and none is wider than 800 px, so no picture fills the screen.
- The gallery has no captions. The low building with a canopy may be the bus station, but no page says so: it is described, not named.
- There is no logo file. The name is set in wide capitals like the lettering on the buses; red comes from the banner and the red bus,
  yellow and the chequered band from the taxis (used only beside the taxi number).

## For the next site

- A CSS rule for all cells of a row can undo the colour of one special cell further up: look at the first cell in a screenshot.
- `magick page.png -crop` needs `+repage` first after `+append`, or it returns one piece.
