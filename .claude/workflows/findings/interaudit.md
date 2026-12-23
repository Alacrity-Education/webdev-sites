# interaudit

Audit and accounting firm in Bucharest, Sector 4. Official site: https://interaudit.ro/, read on 23 December 2026.
Romanian at `/`, English at `/en`, five pages each. Plain CSS and typed JSON; the structure comes from `site/elitcontab`.

## Original menu and where each item went

The original menu is flat and exists in Romanian and English, so this one is flat too, in the same order.

| Original | Romanian | English |
| --- | --- | --- |
| Home | `/` | `/en` |
| Servicii / Services | `/servicii` | `/en/services` |
| Noutăți / News | `/noutati` | `/en/news` |
| Contact | `/contact` | `/en/contact` |
| Linkuri utile / Links | `/linkuri-utile` | `/en/links` |
| Transparency reports 2025 and 2024 (home page) | home page and `/noutati`, linked PDFs | same |
| Offer request form (contact page) | e-mail with a prepared subject and fields; the form is linked | same |

## Sources and choices

- Services: the official services page. Diacritics added; the English text is a translation of the Romanian one, which is newer.
- Registration numbers, turnover, quality inspection, independence and rotation: the 2025 transparency report, dated 15 April 2026.
- Fiscal code: the one in the 2024 and 2025 reports. To be confirmed by the firm.
- The 2025 report says that no audit of financial statements was provided that year; `/noutati` says so too. Do not write about audit clients.
- News: two notices about 2012 and 2019 are listed with their dates and linked, without their figures.
- Contact persons appear with the qualifications the firm publishes. Only the office number is shown.
- Photos are linked from the official site. They do not name anyone, so the pages have no captions and never call them the team.
- Useful links: addresses updated to the current ones of the same institutions. The National House of Public Pensions is listed under its present name and address.
- First screen: our own drawing, a shelf of binders under the arc of the logo. The logo is redrawn from the published one.

## Open placeholders

- Opening hours and postal code (marked on the contact page)
- Fiscal code to be confirmed
- Photographs of the office or team, fees, map point, privacy page

## For the next site

- A logo with straight letters is cleaner redrawn as shapes over the enlarged original than traced: small GIFs give rounded letters.
- Two languages in one table: pages carry a `key`, and `getPairs()` in `src/data/site.ts` stops the build when a page has no translation.
- Not opened, because they refuse or did not answer: cnas.ro, cnpp.ro, mfinante.gov.ro, insse.ro, monitoruloficial.ro. Check these links by hand.
