# generalaviation (General Aviation Services, Bucharest)

Source: http://www.generalaviation.ro/, read on 23 December 2026. No `robots.txt`, no terms page, footer "Copyright © 2012 GENERAL AVIATION SERVICES". English only.

## Original menu and where each item went

The original menu is flat, so this one is flat too.

| Original | Here |
| --- | --- |
| Logo, home | `/` |
| Flight Support | `/flight-support` (sections: dispatch, slots, fuel, maintenance, ground support, credit) |
| Charter Flights | `/charter-flights` |
| Consultancy | `/consultancy` (acquisition, management, airline startup) |
| Aircraft sales | `/sales` |
| Contact us | `/contact`, as the highlighted button |

## Open points for the company

- Registered name, tax number (CUI) and trade register number: placeholder on the contact page. The website uses "General Aviation Services" and once "General Aviation Service".
- Aircraft for sale: the three descriptions are dated 1 August 2012. They stand under a heading with that date, link to the PDFs and ask visitors to call. The forms name another company, Eurojet Romania S.R.L.; the page does not.
- The 9% disbursement rate and the list of fuel airports have no date. Both ask for confirmation by phone.
- AOC: the source says "under own or its partners AOC". Kept in those words.
- Office visiting hours are not published; the page asks visitors to call first.

## Changes to the text

- Shortened, with typing errors corrected. Left out: "on time, every time", "maximum right price", and maintenance that "exceeds" manufacturers' standards.
- The address is written with "Șos." and Romanian letters; the fax number is grouped as +40 21 232 0764.

## Pictures

- Three photos from the home page (980 × 384) have a dark text panel on the right. The changed copies in `public/images/` keep the clear part, 680 × 368. The hero box has nearly the same proportions, so almost nothing is cut.
- Four smaller photos are linked from the company's website, over `https://www.`.
- Not used: the photo with a row of small jets, which shows another operator's registrations.
- The photos carry no captions: the source does not say what they show.
- `gas-emblem.svg` is redrawn from the published logo (234 × 107 px); `favicon.svg` is its centre.
- `romania.svg` comes from Natural Earth (public domain). Airport positions are in `content/globals/airports.json`, in percent.

## For the next site

- The skeleton of `site/develtor` (plain CSS, a few blocks) works well for a small English site.
- `FuelMap`: labels are HTML over the SVG, so they stay readable on phones.
- With four short menu items and a button, a menu breakpoint of 1024 px is enough.
