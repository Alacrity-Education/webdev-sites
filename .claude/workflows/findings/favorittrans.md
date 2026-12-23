# favorittrans

FAVORIT TRANS SRL, coach hire and regular bus routes, Gheorgheni. Official site: https://www.favorittrans.ro/
Read on 23 December 2026. No robots.txt, no terms page, no notice against reuse. Footer: "© 2026 Favorit Trans SRL".

## Original menu and where each item went

A flat menu of five items, the same in the footer, in two languages. Hungarian is the default at `/`, Romanian is `indexro.php`.
The new site keeps labels, order and the default language.

| Hungarian | Romanian | Here |
| --- | --- | --- |
| Rólunk (`index.php`) | Despre noi (`indexro.php`) | `/`, `/ro` |
| Járműpark (`jarmupark.php`) | Parc auto (`parc-auto.php`) | `/jarmupark`, `/ro/parc-auto` |
| Szolgáltatások (`szolgaltatasok.php`) | Servicii (`servicii.php`) | `/szolgaltatasok`, `/ro/servicii` |
| Menetrendek (`aktualis-jarataink.php`) | Curse regulate (`curse-regulate.php`) | `/menetrendek`, `/ro/curse-regulate` |
| Elérhetőség (`elerhetoseg.php`) | Contact (`contact.php`) | `/elerhetoseg`, `/ro/contact` |

The flags became a language link to the same page. The floating Facebook button became a link in the footer and on the contact page.
The strip with the EU, Government and Structural Instruments 2014-2020 logos stays in the footer, linked, as on every original page.

## Placeholders

- Contact page: company registration number and CUI.

Not published, so the pages ask visitors to phone: timetable validity dates, ticket, pass and hire prices, stops on the way to Budapest,
arrival times there, days on which the office is open, number of vehicles, year of founding.

## Differences between official pages

- Seats: the home page lists 16, 20, 26, 35, 49, 50; the inner pages 17, 19-20, 26, 35, 49, 50; the fleet page has an Iveco with 16-20 and an Iveco Daily with 19.
  Here: "16-50", each vehicle as captioned on the fleet page, and one line for the 17 and 26 seat vehicles, which have no photo.
- Route title: Ártánd in Hungarian, Borș in Romanian (two sides of one border crossing). Kept as in each language.
- The page description, not the visible text, of the timetable names Reghin and Oradea on the Budapest route. Left out: ask the company.
- Two departures are marked as temporarily not running (Monday 06:00 from Gheorgheni, Wednesday 18:00 from Budapest). They are struck out in the
  timetable and absent from the home page.
- "Abonamentul este valabil și cu rambursare!" / "A bérlet érvényes visszafizetés esetén is!" is copied as published; ask the company what it means.
- The slogan says "ieftin" (cheap) in Romanian and "gyorsan" (quickly) in Hungarian. Kept as in each language.
- Equipment (air conditioning, WC and so on) is published for the fleet as a whole, so no single vehicle claims it.

- House numbers on the Hungarian pages are printed as "11 szám"; written here as "11. szám".

## For the next site

- Own small app: `src/views/` has one component per page for both languages, `src/lib/i18n.ts` holds all addresses, one root layout per language.
- `SeatBar.tsx` draws one mark per seat on a scale of 50. It compares a fleet without inventing seat plans.
- A timetable with four stops and two trips fits a phone when stops are rows and trips are columns.
- Photos are at most 1000 px wide, so the first photo fills only the left 56% of the window. All are linked and under 1 MB;
  `public/og.jpg` is the only changed copy.
- Two photos carry a photographer's credit in the lower left corner. The crop keeps it, and a caption repeats it.
- Not opened: the Facebook and Google Maps links.
