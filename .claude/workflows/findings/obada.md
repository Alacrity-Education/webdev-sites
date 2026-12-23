# obada

Source: https://www.obada-transmontana.ro/ (Romanian only), read on 22 December 2026. `robots.txt` allows the public pages.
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

- `content/routes.json` holds the stops of the official routes page in its order; `raw` is the printed name, `town` and `place` are the names shown.
- Horezu – Timișoara: each stop from Orșova to Belinț is shown once.
- The return of Craiova – Timișoara is shown with its own stops.
- `content/stations.ts` holds the departure places, each with its source and date, and the destinations that the bus stations list without a stop list. The search answers for those too.

## Questions for the company

- What are the departure and arrival times, days of operation and ticket prices, and which phone number takes bookings, and when?
- What are the hours and prices of the car service, the room prices and the current menu prices?
- Is there a direct phone for the restaurant and guest house?
- How large is the fleet, and what do occasional trips cost?
- Does the return of Craiova – Timișoara stop at the same places as the way out?

## Left out on purpose

- Times of another operator's coaches through Horezu.
- Names of employees, the bank account, ISO certificates.
- Pictures that do not clearly show the company's own places (service, one restaurant interior).

## Photos

The hero is the colour half of a picture that holds two versions, one above the other. Three restaurant photos are cut out of banner collages and straightened.
The other photos are linked and shown no larger than their files (225 to 270 px).

## For the next site

- For routes without times the model still works: search by stop, show the departure place with its date, and put the phone number where the time would be.
- A source line must name every page its facts come from: the addresses on the contact page come from three pages.
- A price is shown with a request to phone first, or left out everywhere; not both on one site.
