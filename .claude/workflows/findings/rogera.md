# rogera

Prototype for S.C. ROGERA S.R.L., Chișoda, Timiș county: vegetation clearance, sanitation, pest control and a
sheep farm. Source: http://www.rogera.ro/ (read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Ferma ROGERA | `/ferma-rogera` |
| ROGERA Servicii (group with its own page) | dropdown "ROGERA Servicii"; its page is "Toate serviciile", `/rogera-servicii` |
| Servicii de defrisare | `/servicii-de-defrisare` |
| Activitate de salubrizare | `/activitate-de-salubrizare` |
| Activitatea de deratizare, dezinsectie, dezinfectie | `/activitatea-de-deratizare-dezinsectie-dezinfectie` |
| Contact | `/contact`, with a link to the company's own form |
| Languages RO, EN, FR | `/`, `/en`, `/fr` |

- The order of the menu is taken from the HTML (Contact comes first there and Prima pagina last) and read as floated
  right. It was not checked in a browser.
- English and French are one page each: farm, a short list of services, contact. Italian and "Noutati / Evenimente" are not carried over.

## Pictures

- Photos of the farm and of the work, and the logo, are in folders that robots.txt closes to all robots, so they were not opened. The drawings are ours; pages link to the company's galleries. The name in the header is plain text over three stripes in the colours of the company's site icon.

## Sources used

- Leased land: both figures are shown; the table uses 315 ha, which has a breakdown.
- Phase 2 daily gain: in grams, as on the English page.
- Space per head in the shed: shown as the company's figure.
- Founding year, founder, series per year, sectors, machinery and export years: the English and French versions.
- Transport licence: ARR.
- Brand names are written as their makers write them: Swingfog, CLAAS.
- The pages carry the year of the figures and ask visitors to phone first.

## Notes for the next site

- Code started from `ecofresh`. New blocks: `Rows`, `Figures`, `Phases`, `Contact`, `Cards`.
- One root layout per language with a shared `Shell` component, and `global-not-found.tsx` for the 404 page.
- The arrow on external links comes from CSS with alternative text per `:lang()`, so shared components need no language prop.
- `crawl.mjs` knows the unofficial-site notice only in Romanian, Hungarian and English: its one remark, on `/fr`, is expected.
- A drawn first screen needs a second, narrower crop for phones: `peisaj-ingust.svg` is the same drawing with another `viewBox`.
  Look at the widths between phone and tablet too: a fixed height cut the top off the square crop from 420 to 767 px, so it
  is now used only below 480 px, where it is shown whole.

## Questions for the company

- How much land is leased for feed: 315 ha (used here) or 300 ha?
- Which farm figures and clients are current?
- Which certificates and permits are in force, with their dates?
- Which services should the site show, and what does sanitation cover?
- What are the opening hours, mobile number, tax code and Trade Register number?
- What are the prices and the area served for new clients?
- What does the farm offer now (breeds, weights, quantities, terms)?
- What is the space per head in the sheep shed?
