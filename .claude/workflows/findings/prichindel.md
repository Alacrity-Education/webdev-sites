# prichindel: findings

Site: Teatrul de Păpuși „Prichindel” Alba Iulia. Romanian, with a smaller English part, as on the original.
Sources: https://www.teatrulalba.ro/ and https://fitab.ro/ , read on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagină | The logo, and the footer |
| Despre noi > Prezentare, Actori, Echipa | `/prezentare`, `/actori`, `/echipa` |
| Despre noi > Declarații de avere, Transparența veniturilor, ROF, ROI, Informări – Legislație, Organigrama, Cod etic | Despre noi > Informații publice, external links |
| Despre noi > Cereri – Informații / Reclamații | `/contact#cereri`, with the forms as PDF and a link to the official form |
| Spectacole > Repertoriu curent, Arhivă | `/spectacole` with an age filter and a duration filter, `/spectacole/arhiva` |
| Program | Program > `/program` |
| Bilete online (Eventim) > Informații utile pentru public | Bilete online > Eventim, `/bilete`, `/bilete#reguli` |
| Anunțuri | `/anunturi`, newest ones, linked to the official pages |
| Media | `/media`, linked to YouTube |
| Contact | `/contact` |
| English flag: Home, About us, Team, Performances, Online reservation, Contact | `/en` and its pages; Media leads to the Romanian page, as on the original |
| Home and footer links: fitab.ro, UNITER, sgg.gov.ro, fiipregatit.ro, privacy, cookies | `/festival` (menu: Program) and the footer |

New pages from facts scattered over the official pages: `/grupuri`, `/festival`, `/ateliere`.

## Questions for the theatre

- What are the next performance dates?
- Group bookings: what are the steps, price, minimum number and contact? The site suggests Marketing Cultural.
- Can one reserve by phone or e-mail, and what are the box office hours on holidays?
- What are the festival and workshop dates for 2027?
- Is there access with a wheelchair or pram, and parking?
- How long is „Tati e trăsnit”, and how should „Alba – meleaguri de poveste” and „Ciuboțelele ogarului” be presented?

## Sources used

- Accounting phone: the Romanian contact page (…938).
- Running times: the Romanian pages, in both languages. Where the Romanian page has none, the English one is used and the show page says so (`fromEnglish`).
- Shows: the full list of the repertoire page, plus „Cina Regelui Bubu” from the event pages: 32.
- „Șoricelul și balerina”: premiere date from the September 2026 poster; its text is a summary of the English page.
- Places of the performances from 18 November 2026 come from the monthly programme poster.
- Workshop ages, days and cost come from the January 2026 poster.
- Facebook and Eventim: the addresses of the Romanian header.
- „Universul din lanterna magică” (archive): the "vârsta minimă" line.

## How this branch is built

Plain React and one stylesheet, two root layouts (`(ro)`, `(en)`) and `global-not-found.tsx`. `npx tsc --noEmit` gives 0 errors.

| To change | Edit |
| --- | --- |
| A show | `content/shows/<slug>.json`; `min`, `max` and `minutes` drive the filters; `en` holds the English page |
| Dates | `content/globals/program.json`; upcoming and past are worked out in the browser |
| Menu, phones, links | `src/site/nav.ts` |
| Age groups | `src/site/groups.ts` |
| Colours | top of `src/app/globals.css`: dark red from the logo, one yellow |

## Useful for the next site

- WordPress portfolio pages carry galleries that the REST answer leaves out: read the page itself. It also lists the smaller sizes, good for `srcset`.
- Monthly programme posters and workshop posters are in the media library even when no page shows them.
- Event pages can hold new productions: read them beside the repertoire page.
- The logo was traced with `potrace` from a 374 px file enlarged 8 times.
