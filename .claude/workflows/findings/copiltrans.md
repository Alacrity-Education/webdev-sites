# copiltrans

Source: https://copiltrans.ro/ (Romanian only), read on 23 December 2026. There is no `robots.txt` (404), no terms page and no notice of a move;
the footer has a general copyright line. Built with four pages and plain CSS, on the file layout of `viltrans`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Orar transport | `/orar` |
| Oferta de servicii | `/oferta` |
| Contact | `/contact` |
| Facebook icon in the footer | footer and `/contact` |

The original menu is flat, so this one is too.

## Facts

- The timetable has no date on the page. The server gives 29 August 2025 as the last change of the file. The pages ask people to phone before they leave, on the home page too.
- `content/timetable.ts` holds every published time. Run III from Negrești-Oaș takes 35 minutes to Orașu Nou, the others 20: copied as published, to be confirmed by the company.
- Only Monday to Friday and Sunday are published. Saturday and holidays: "phone us".
- Vehicles (minibuses of 19 seats, one coach of 50) come from an undated page, whose file dates from 2014, so the pages ask people to confirm them by phone.
- Phones: 0766 499 800 and 0757 185 871 stand in the header of every official page; 0766 499 811 (customer relations) only on the contact page.

## Open placeholders

Company address (the site gives none) and registration data, validity date of the timetable, fares, boarding places, reservations, Saturday and holiday service,
hours when the phone is answered, hire prices, current vehicles, booking and cancellation terms, licence number, larger photos of the vehicles.

## Left out on purpose

- The second e-mail address on the contact page: a personal one. The company's general address is used.
- The launch text "Ce ne dorim" ("prin lansarea acestui site").
- The banner picture of a child with goggles: a drawing of the minibus takes its place.

## Pictures

- One linked photo, 160 by 150 px, shown at its own size.
- Our own drawings: `public/images/microbuz.svg` (after the photo and the lettering on it), `public/images/og-copiltrans.png` (made from it), the favicon.
- `public/brand/logo.svg`: the company's red script name, redrawn with the outlines of Pinyon Script (open licence), a close match.
- The stars that mark the stops come from the ring of stars on the bonnet.

## For the next site

- With one small photo, a drawing of the firm's own vehicle, standing on the line of the stops, can fill the first screen.
- Four stops and the run number fit in one table at 320 px if the header is small and the run number is only "I", "II".
- Overpass sits high in its line: buttons and the menu need a little more padding above.
