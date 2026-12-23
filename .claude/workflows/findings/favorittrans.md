# favorittrans

FAVORIT TRANS SRL, coach hire and regular bus routes, Gheorgheni. Official site: https://www.favorittrans.ro/
Read on 23 December 2026. No robots.txt.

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

Pages ask visitors to phone for timetable validity, prices, stops on the way to Budapest and office days.

## For the next site

- Own small app: `src/views/` has one component per page for both languages, `src/lib/i18n.ts` holds all addresses, one root layout per language.
- `SeatBar.tsx` draws one mark per seat on a scale of 50. It compares a fleet without inventing seat plans. Each vehicle has the seats of its caption on the fleet page.
- A timetable with four stops and two trips fits a phone when stops are rows and trips are columns.
- The first photo fills the left 56% of the window. All photos are linked; `public/og.jpg` is the only changed copy.
- Two photos carry a photographer's credit in the lower left corner. The crop keeps it, and a caption repeats it.
- Not opened: the Facebook and Google Maps links.

## Questions for the company

- Until when does the present timetable apply, and when do the two suspended departures start again?
- How many seats does each vehicle have today?
- Which towns does the Budapest route serve?
- Under which conditions can a pass be refunded?
- Which prices should be shown for tickets, passes and hire?
