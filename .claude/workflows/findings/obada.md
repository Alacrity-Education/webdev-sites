# obada

Source: https://www.obada-transmontana.ro/ (Romanian only), read on 22 December 2026. `robots.txt` allows the public pages.
The footer has a general "all rights reserved" line; the terms page is about transport and does not limit reuse.
Built on the model of `romdantrans`: the search by town, the menu and the footer come from there.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Transport | dropdown: routes, each route, departure places, booking, terms; the booking portal is linked from the booking text |
| Service+ITP | `/service-itp`, with the two bus stations as on the original page |
| Restaurant | `/restaurant`: restaurant, club-cinema, guest house |
| Contact | `/contact`; the discounts are on `/rezervari` |
| Footer: Despre noi | `/despre-noi`, in the footer |
| Footer: Trasee | `/trasee` |
| Footer: Noutăți | `/noutati`, in the footer |
| Footer: Termeni și condiții | `/termeni`, a summary with a link to the full text |

The original menu has no dropdowns. "Transport" got one because the six routes have a page each here.

## Routes

- `content/routes.json` holds the stops of the official routes page in its order; `raw` is the printed name, `town` and `place` are the same name with diacritics.
- Horezu – Timișoara prints every stop from Orșova to Belinț twice; it is shown once.
- The return of Craiova – Timișoara leaves out three stops; the page says so.
- `content/stations.ts` holds the departure places, each with its source and date, and the destinations that the bus stations list without a stop list. The search answers for those too.

## Open placeholders

Departure and arrival times, days of operation, ticket prices, which phone number takes bookings and when, hours and prices of the car service,
room prices, a direct phone for the restaurant and guest house, current menu prices, current size of the fleet, prices of occasional trips.

## Left out on purpose

- Times of another operator's coaches through Horezu, from a notice of 2013. The news page only says that the notice exists.
- Names of employees, the bank account, old ISO certificates.
- Pictures that do not clearly show the company's own places (service, one restaurant interior).

## Photos

The hero is the colour half of a picture that holds two versions, one above the other. Three restaurant photos are cut out of banner collages and straightened.
The other photos are linked and shown no larger than their files (225 to 270 px).

## For the next site

- When a company publishes routes without times, the model still works: search by stop, show the departure place with its date, and put the phone number where the time would be.
- A source line must name every page its facts come from: the addresses on the contact page come from three pages.
- A price from an undated page is shown with a request to phone first, or left out everywhere; not both on one site.
