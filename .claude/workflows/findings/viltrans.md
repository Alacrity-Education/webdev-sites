# viltrans

Source: https://viltrans.ro/ (Romanian only), read on 23 December 2026. There is no `robots.txt` (404), no terms page and no notice of a move;
the footer has a general copyright line of 2016. Built with a few pages and plain CSS, on the file layout of `daghemana`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Excursii | `/excursii`: five routes, each with its stops |
| Curse regulate | `/curse`: two routes, the timetable as text, subscriptions |
| Inchirieri microbuze | `/inchirieri`, with the four photos of the vehicles |
| Galerie foto | `/galeriefoto` |
| Contact | `/contact` |
| Home page boxes: Oferte, Contact, Cariera, Despre Viltrans | the excursions and "Despre Viltrans" sections of the home page; "Carieră" is on `/contact` |

The original menu is flat, so this one is too. The page addresses are the original file names without `.html`.

## Facts

- The timetable is a picture dated 01.01.2015 (`images/scan1.png`). `content/routes.ts` holds it as text; times printed in red run Monday to Friday.
  The date stands in every heading and link that leads to it, with the request to phone above the table and on the home page.
- 5:20 from Obogeni carries the printed mark "SAT", which is not explained. The page shows it as printed and asks people to phone.
- The route list writes "Izvorul Rece", the timetable "Izvoru Rece"; the route list is used.
- Phones: 0745 641 805 for routes, hire and jobs; 0747 078 620 for excursions; 0350 802 452 general.
  The phone button in the header (`src/components/Header.tsx`) shows the excursions number on `/excursii` and `/galeriefoto`, the other one elsewhere.
- "Peste 20 de ani" is the firm's own wording of 2016. No founding year is published, so no newer figure is computed.

## Open placeholders

Current timetable, ticket and subscription prices, departure station in Râmnicu Vâlcea, times at the stops on the way, dates, prices, length and departure
place of the excursions, hire rates and conditions, number of vehicles, hours of the office and of the phones, which jobs are open now.

## Left out on purpose

- The three customer comments of June 2016: old, with the names of private persons.
- The studio picture of a black van and the clip art. The word "new" about the minibuses, which dates from 2016.

## Photos

All linked. The largest size is 516 px wide, so the first screen shows the photo beside the text, not across the page. The five excursion thumbnails are 264 px wide.
Changed copies: the logo traced to `public/brand/logo.svg`, the favicon made from its first letter, and the share image `public/images/og-viltrans.jpg`.
Facebook links are taken from the site and were not requested.

## For the next site

- A logo saved without smooth edges traces badly at once: enlarge it 16 times, blur it (`-blur 0x14`), then threshold and trace.
- `Stops` in `src/components/Bits.tsx` draws a list of stops as a line: across on wide screens, down on phones. It is an ordered list, so it reads well without CSS.
- Say the days in words under each time; colour alone was the only mark in the printed timetable.
