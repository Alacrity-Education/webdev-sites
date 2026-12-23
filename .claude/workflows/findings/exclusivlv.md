# exclusivlv

Source: https://www.exclusiv-lv.ro/ (Romanian only), read on 23 December 2026. There is no `robots.txt` (404), no terms page
and no notice about a new website; the footer has a plain copyright line. Model: `site/romdantrans`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`, "Acasă" |
| Prezentare | `/prezentare` |
| Servicii | `/servicii` (hire, how to ask for an offer, routes) |
| Program Transport, a page with five route buttons | dropdown: `/program-transport` and one page for each route, in the same order |
| Contact | `/contact` |
| Home page links: Comunicat de presa, Comunicat de presa Grant | `/comunicate`, in the footer and on Prezentare, with links to both originals |
| Home page link: Tarife de inchiriere | `/servicii#oferta`; no rates are published |

## Timetables

- The official timetables are pictures without a date. `content/routes.ts` copies them line by line, with empty cells as `null`.
- The tables name a town over each column. The site lists the times by town and asks visitors to confirm the departure time by phone.
- No "next departure" and no "today" badge: the timetables are from 2013 and 2022. The page only opens on the current kind of day.
- For Tarna Mare, Apateu and Gherța Mică there is a table for Monday to Friday; for the weekend the site asks visitors to phone.
- The year stands beside every route in the lists and in the heading of every table. It comes from the HTTP `last-modified` of the route
  pages: 4 October 2013 for Tarna Mare and Gherța Mică, 22 November 2022 for the other three.

## Open placeholders

Ticket prices, stops, journey times, holiday timetable, weekend timetable of three routes, hire rates, office hours, date of the vehicle list,
times in Turț, and in Apateu and Corod on the Culciu Mare route.

## Questions for the company

- Are the timetables of 2013 and 2022 still valid? Are the times departures from the town above them?
- Do the Culciu Mare buses stop in Apateu, also at weekends? At what times do they pass through Apateu and Corod?
- Between Satu Mare and Halmeu, how many buses run each day? The site follows the table.
- Is the address str. Horia nr. 1/3 or nr. 1? The site uses the contact page, nr. 1/3.
- Which phone and e-mail address are for which service? The site shows both numbers and both addresses.
- Does the Volkswagen Crafter have 12 or 16 seats? Both are shown, with a request to phone.

## Photo and logo

- One photograph of a vehicle exists (800 x 600). It is linked. On the home page CSS shows its upper part, and on phones its left part at full height; Prezentare shows all of it, with its date.
- The name was traced from the banner with `potrace` (`public/brand/exclusiv-lv.svg`).

- `public/brand/share.png`, the picture shown when the address is shared, is the traced name on red.

## For the next site

- `Board.tsx` (all routes by day, both ways) and `Timetable.tsx` (tables by day) suit firms that publish times by town and by kind of day.
- Do not mark a "next departure" from an old or undated timetable: it looks like live information.
