# nlleasing

Vehicle leasing company in Timișoara. Official site: https://nl-leasing.ro/, read on 23 December 2026.
Romanian at `/`, German at `/de`, six pages each. Plain CSS and typed JSON; the code structure comes from `site/interaudit`.

## Original menu and where each item went

The original menu is flat and exists in Romanian and German, so this one is flat too, in the same order.

| Original | Romanian | German |
| --- | --- | --- |
| Home | `/` | `/de` |
| Despre noi / Über Uns | `/despre-noi` | `/de/ueber-uns` |
| Filozofie / Philosophie | `/filozofie` | `/de/philosophie` |
| Servicii / Dienstleistungen | `/servicii` | `/de/dienstleistungen` |
| Parteneri / Partner | `/parteneri` | `/de/partner` |
| Contact / Kontakt | `/contact` | `/de/kontakt` |

The application forms are requested by e-mail with a prepared subject and fields.

## Sources and choices

- All texts come from the twelve official pages, both languages. History is told with years (1977, August 2006).
- Address and phone of the firm also appear on the parent company's contact page. The partners' addresses and phone numbers were compared with their own websites; ASKO's street number is the one on its own page.
- Contact persons appear with their role and the office's phone and e-mail.
- First screen: our own drawing. The trailer of a truck carries the title; every wheel is the ring motif of the logo. On narrow screens the truck runs off the right edge.
- The logo is redrawn as shapes over the enlarged original. The contract photo and the partner logos are linked from the official site.

## Questions for the firm

- Which opening hours apply? Marked on the contact page.
- Can the firm send both application forms (companies and individuals)?
- Is the list of documents and the 48-hour answer still valid? The pages ask visitors to phone first.
- Are the bank name, the accounts and the two contact persons current?
- Are there photographs of the office, the team or financed vehicles, and a privacy page?

## For the next site

- A title set as HTML on a drawn vehicle stays readable and selectable. Let the drawing around it be cropped by the screen edge instead of shrinking it.
- `tel()` keeps the "(0)" of foreign numbers: write "+43 662 ...", not "+43 (0)662 ...".
