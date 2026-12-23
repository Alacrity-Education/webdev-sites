# romdantrans

Source: https://romdantrans.ro/ (Romanian only), read on 22 December 2026. `robots.txt` allows everything.
There is no terms page.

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
  It was made by a script from the pages, and compared with the pages time by time; compared again on 23 December 2026, no difference.
- `content/routes.ts` holds the search and the remarks shown under single tables (times to confirm, one-way timetables, repeated stops).
- Tables have up to four trips side by side on a phone; the route with 12 trips is split in three tables there.
- `PhoneFirst` stands above the times on every page that shows them. No mark for the next departure, no reading date.

## Open placeholders

Ticket prices, days of operation, return times for Galați, Iași and Tulcea–Constanța, the station of the Tulcea–Constanța departure,
street address, opening hours of the station and dispatch, conditions of carriage (luggage, cancellation, children, pets, delays), hire rates, size of the group discount.

## Questions for the company

- Coach hire: is 0743 983 449 or 0768 120 360 the first number to call? Both are shown.
- Can a booking in RezBil be paid online too, or only on boarding? The page says on boarding.
- Bârlad–Vaslui: the times are shown as departures from the town in the heading of the column. Is that right? At what time does run 1 leave Vaslui?
- Bârlad–Banca–Viișoara, return run 2: at what time does it stop at Bârlad IRB?
- Tulcea–Constanța: from which station does the 14:00 service leave, and when does it return?

## Photos

Files of 300 to 1000 KB were made smaller (`public/images/`); lighter ones are linked.

## For the next site

- `src/components/Combobox.tsx` with `combobox.css` is a searchable dropdown for town fields, instead of a native `<datalist>`. It knows nothing about this site:
  give it the options, the matching function and, if wanted, the options to offer first. It uses the colour variables of `globals.css`.
- On a phone, closing the keyboard takes the focus from the field without giving it to anything else. A list that closes on every loss of focus then loses the tap.
- Two villages can share a name on one route (Popeni). Give each its own search key.
- When only one direction is published, the search should say so instead of "no direct service".
- In zsh, write `"${B}:path"` for `git show`; `$B:t` is read as a modifier.
- Equipment lists can be pictures (`foto/dotari.jpg` on the fleet page): look at them before using the general text of the home page.
