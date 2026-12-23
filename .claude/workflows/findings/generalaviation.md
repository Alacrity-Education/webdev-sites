# generalaviation (General Aviation Services, Bucharest)

Source: http://www.generalaviation.ro/, read on 23 December 2026. No `robots.txt`. English only.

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

## Questions for the company

- Which registered name, tax number (CUI) and trade register number should the contact page show?
- Which aircraft are for sale now?
- Which disbursement rate and which fuel airports apply now?
- Which operators holding an AOC manage and fly the aircraft?
- Which maintenance organisations carry out the maintenance?
- When can visitors come to the office?

## Changes to the text

- Shortened and lightly edited. Aircraft management is described as arranged through an operator holding an AOC.
- The address is written with "Șos." and Romanian letters; the fax number is grouped as +40 21 232 0764.

## Pictures

- Three photos from the home page (980 × 384) have a dark text panel on the right. The changed copies in `public/images/` keep the clear part, 680 × 368. The hero box has nearly the same proportions, so almost nothing is cut.
- Four smaller photos are linked from the company's website, over `https://www.`.
- The photos carry no captions.
- `gas-emblem.svg` is redrawn from the published logo (234 × 107 px); `favicon.svg` is its centre.
- `romania.svg` comes from Natural Earth (public domain). Airport positions are in `content/globals/airports.json`, in percent.

## For the next site

- The skeleton of `site/develtor` (plain CSS, a few blocks) works well for a small English site.
- `FuelMap`: labels are HTML over the SVG, so they stay readable on phones.
- With four short menu items and a button, a menu breakpoint of 1024 px is enough.
