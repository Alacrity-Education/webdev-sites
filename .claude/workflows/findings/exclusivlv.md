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
- The tables name a town over each column and do not say departure or arrival. The site reads them as departures and says so.
- The next time today is marked in Romanian time. It is not marked on legal holidays, nor for Apateu, which runs in school time only.
- For Tarna Mare, Apateu and Gherța Mică only Monday to Friday is published. The site says "orar nepublicat", not "no service".
- The lists of all routes say above the times when the official pages were last changed (2013 for two routes, 2022 for three), show the
  official route name for Culciu Mare and say that fewer times are published in Porumbești.
- Each route page gives the date of the last change of the official page (HTTP `last-modified`) and asks to phone first.

## Open placeholders

Ticket prices, stops, journey times, holiday timetable, weekend timetable of three routes, hire rates, office hours, date of the vehicle list,
times in Turț, and in Apateu and Corod on the Culciu Mare route.

## Choices between official pages

- Address: contact page "nr. 1/3", press release "nr. 1". The contact page is used; Contact says so.
- Phones: 0361-429229 on the main pages, also 0361-429049 on route pages (alone on the Gherța Mică page). Both are shown with their use.
- E-mail: the Gmail address on the main pages, office@ on the route pages. Both are shown on Contact.
- Volkswagen Crafter: 16 and 12 seats in the same line. Both are shown.
- Satu Mare – Halmeu: "16 curse pe zi", 5:00–21:00 on Servicii; the table has 16 times on weekdays only, the last at 20:50. The table is used.
- The press release of February 2021 announces the end of the project and also gives a duration of up to 12 months.

## Photo and logo

- One photograph of a vehicle exists (800 x 600). It is linked. On the home page CSS shows its upper part; Prezentare shows all of it, with its date.
- The name was traced from the banner with `potrace` (`public/brand/exclusiv-lv.svg`).

- `public/brand/share.png`, the picture shown when the address is shared, is the traced name on red.

## For the next site

- `Board.tsx` (all routes by day, both ways) and `Timetable.tsx` (tables by day) suit firms that publish times by town and by kind of day.
- Do not mark a "next departure" on a route that runs in school time only: school holidays are not in `dates.ts`.
