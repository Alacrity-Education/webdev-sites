# ecofresh

Redesign prototype for Eco Fresh, laundry and dry cleaner in Bucharest, sector 1. Source: https://ecofresh.ro/ (seven pages, Romanian, read on 22 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`: slogan from the original banner, shops and hours, services |
| Curatatorie ecologica | `/curatatorie-ecologica` |
| Spalatorie profesionala | `/spalatorie-profesionala` |
| Curatat haine din piele | `/curatat-haine-piele` |
| Reparatii croitorie | `/reparatii-croitorie` |
| Curatatorie covoare | `/curatatorie-covoare` |
| Contact | `/contact`: pickup number, e-mail, shops, hours, link to the company's own map |

The original menu is flat, seven items in a bar under the logo. It stays flat, with the same order and labels, in its own
row under the logo. Service pages end with the list "Servicii", which the original shows at their side.

## Open placeholders

- Prices and turnaround times: none are published.
- Home pickup: area, cost, minimum order, times.
- Hours on legal holidays.
- What counts as a small (free) repair and what the complex ones cost.
- Fur: named only in the banner of the original, with no details.
- Legal name and tax code: not on the company's pages, so the site says only "Eco Fresh".
- Photos of the shops and staff: the original has none.

## Notes

- Hours have no date on the source page; its newest notice is from August 2025. Every list of hours says so and asks people to phone first. There is no "open now" for the same reason.
- Str. Banu Antonache nr. 55 has two intervals for weekdays on the contact page: "modificat" 8:00–18:00 and 8:00–20:00. The site shows the first and mentions the second.
- 0733 689 664 is both the pickup number and that of the Metropolis Center shop.
- The company's map gives the shops district names, without addresses. They are not used as names here.
- Statements about safety of the cleaning substances are quoted, with a link to the page they come from.
- Photos are linked and at most 474 px wide, so they are never wider than that. Two have a printed border: `zoom` in `content/media/` enlarges them inside their frame, with no copy in git.
- The logo is redrawn as SVG from the published banner: letters traced with `potrace` after a light blur, drops drawn as ellipses.
- The clothes rail on the home page (`public/umerase.svg`) is our drawing; each piece stands for a service.
- Code started from the `buildeco` branch. New blocks: `Shops`, `Services`, `Steps`, `Quote`.
- With seven long labels, a menu row under the logo works from 1200 px. The header sticks with a negative `top`, so only the menu row stays on screen. The menu's button is placed in the logo row, which keeps `menu-test.mjs` valid.
- Pages of the original that its menu does not list (news and promotions, about, jobs, suggestions, a short English page) were left out: they have no dates, and the offers on their posters may have ended.
- A long phone button in the phone menu was cut at 320 px although `menu-test.mjs` passed: `a[href^='tel:'] { white-space: nowrap }` also applied to it. Look at the 320 px screenshot of the open menu.
