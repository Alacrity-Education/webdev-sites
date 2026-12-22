# romdantrans

Source: https://romdantrans.ro/ (Romanian only), read on 22 December 2026. `robots.txt` allows everything.
The footer has a general "all rights reserved" line and there is no terms page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | the logo, `/` |
| Despre noi | `/despre-noi` |
| Rezervări | `/rezervari`, with links to the RezBil app; nothing of it is copied |
| Flota | `/flota` |
| Curse: Informații curse | `/curse`, search by town and all departures from Bârlad; the 13 route pages are also in this dropdown |
| Curse: Dispecerat Bârlad | `/contact#dispecerat` |
| Închirieri autocare: Excursii ocazionale | `/inchirieri-autocare`, plus links to its two sections |
| Transport intern/internațional | `/transport`, with the conditions of carriage |
| Contact | `/contact` |

Not carried over: the site news of 2013 and the route map page that is not in the menu.

## Timetables

- `content/routes.json` holds every stop and time of the 13 official route pages, in the published order. `raw` is the printed stop name.
  It was made by a script from the pages, and the built tables were compared with the pages time by time.
- `content/routes.ts` holds the search and the remarks shown under single tables (odd times, one-way timetables, repeated stops).
- Tables have up to four trips side by side on a phone; the route with 12 trips is split in three tables there.
- The yellow mark is the next time in the timetable, not a promise that the service runs: the days are not published.

## Open placeholders

Ticket prices, days of operation, return times for Galați, Iași and Tulcea–Constanța, the station of the Tulcea–Constanța departure,
street address, opening hours of the station and dispatch, conditions of carriage (luggage, cancellation, children, pets, delays), hire rates, size of the group discount.

## Choices between official pages

- Coach hire phone: the poster of August 2025 gives 0743 983 449, the hire and fleet pages 0768 120 360. Both are shown, the newer first, with their source.
- Payment: the company's home page says RezBil bookings are paid on boarding; rezbil.ro also mentions online payment. Both are shown with their source.
- Bârlad–Vaslui prints one column for each town and no direction. The times are read as departures from that town, and the page says so.

## Photos

Files of 300 to 1000 KB were made smaller (`public/images/`); lighter ones are linked.

## For the next site

- Two villages can share a name on one route (Popeni). Give each its own search key.
- When only one direction is published, the search should say so instead of "no direct service".
- In zsh, write `"${B}:path"` for `git show`; `$B:t` is read as a modifier.
- Equipment lists can be pictures (`foto/dotari.jpg` on the fleet page): look at them before using the general text of the home page.
