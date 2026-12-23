# bvau: Biblioteca Județeană „V.A. Urechia” Galați

Source: https://www.bvau.ro, read on 22 December 2026. Base: the code of `site/bjbraila`, restyled.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prezentare: Misiunea, Repere istorice, Departamente și personal, Informații publice, Donații și donatori, Axis Libri | `/misiunea-bibliotecii`, `/repere-istorice`, `/departamente`, `/informatii-publice`, `/donatii`, `/axis-libri` |
| Prezentare: Achiziții publice | link to the official page |
| Servicii: Pagina utilizatorului (four tiles) | titled group in the same menu: `/inscriere`, `/imprumut`, `/contul-online`, `/taxe-si-tarife` |
| Servicii: Catalog on-line (same as the top item) | `/contul-online`, which explains the catalogue and the account |
| Servicii: Manifestări culturale, Abonamente periodice, Protecția datelor | `/evenimente`, `/abonamente-periodice`, `/date-personale` |
| Catalog online | direct link to the catalogue, same place in the bar |
| Profesional: Publicații, Bibliografii, Proiecte | `/publicatii`, `/bibliografii`, `/proiecte` |
| Profesional: Plan de activitate, Raport de activitate | `/planuri-si-rapoarte#planuri`, `#rapoarte` |
| Profesional: ANBPR, ABR | links to the official pages |
| Contact: Sediul central, Filiala 1, Filiala 2, Program | sections of `/contact`, and `/program` |
| Palatul CED: seven sections, English version | sections of `/palatul-ced`; the English version is a link |
| Home page only: Întreabă bibliotecarul, Voluntariat, Fotografia ta | `/intreaba-bibliotecarul`, `/voluntariat`, `/fotografia-ta`, linked from the footer and from related pages |
| Home page only: InfoGHID, Blog de memorie locală, social networks | links in the footer |

## Questions for the library

- Hours for Christmas and New Year?
- Reopening date of the central building?
- Photos of the two branches?
- Tariffs for 2027?
- Where are donations, volunteer applications and bibliography interviews received while the central building is closed?
- Which services of the central building are available now? The site follows the hours page and the December 2026 notice: it is closed.
- How many volumes did the first collection have: 3,000–3,500, 5,200, 5,958 or 6,000? The page says which source gives 5,958 (11 November 2026).
- Which programmes fund the building works? PNRR is used.
- Was the Axis Libri publishing house founded in 2009 or 2010? Both are shown.
- Is the CARP workshop on 29 October or 27 November? The event page gives 27 November and says so.
- Is the internet free, or one hour free and then 2.50 lei? The 2026 tariffs are used.

## Dates to maintain

`src/site/hours.ts` has the monthly closing day (last Friday, with announced exceptions in `MOVED`).
`src/site/live.tsx` has `UNCONFIRMED`: 24 December 2026 – 7 January 2027, shown without "deschis acum".

## For the next site

- In the original history timeline each date stands after its text, not before it. Read a few entries against a known date first.
- Alegreya Sans has old-style figures by default. `font-variant-numeric: lining-nums` is needed for hours, phones and prices.
- The catalogue is only linked. It is left out of automated checks.
- Palace photos are shown at several sizes, so resized copies are in `public/images/`. Covers, the 1971 photo, the medals and logos are linked.
- `crawl.mjs` asks for linked photos three at a time. For a one-request-per-second rule, run a copy that asks one at a time with a pause.
- Romanian text on phones: phone numbers, "8:00–10:00", "nr. 1" and "interior 101" break across lines. `tie()` and `.tel` in `src/site/ui.tsx` keep them together.
- Tariff tables: check the limits in the description column ("maxim 10 pagini") as well as the prices.
