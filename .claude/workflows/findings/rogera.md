# rogera

Redesign prototype for S.C. ROGERA S.R.L., Chișoda, Timiș county: vegetation clearance, sanitation, pest control and a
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
- The original translates only the farm page and the contact labels into English and French, so each language here is one
  page: farm, a short list of services, contact. Italian has only translated labels and was left out, as was the empty
  "Noutati / Evenimente" page, which the menu does not list.

## Open placeholders

- Photos of the farm and of the work, and the logo: they are in folders that robots.txt closes to all robots, so they were
  not opened. The drawings are ours; pages link to the company's galleries. The name in the header is plain text over
  three stripes in the colours of the company's site icon.
- Opening hours, mobile number, tax code and Trade Register number.
- Prices, area served for new clients, current certificates with their dates.
- What sanitation covers; the farm's current offer (breeds, weights, quantities, terms).

## Facts settled between pages

- Leased land: 300 ha and 315 ha on the same page. Both are shown; the table uses 315 ha, which has a breakdown.
- Phase 2 daily gain: the Romanian and French texts have no unit, the English one says grams.
- 22 m² for 40 head is published as 0.57 m² per head. Shown as the company's figure.
- Founding year, founder, series per year, sectors, machinery, and export years appear only on the English and French versions.
- Transport licence: "AAR" in English, "ARR" with an explanation in French. ARR is used.
- Brand names are written as their makers write them: Swingfog, CLAAS.
- No page is dated and 2007 is the newest year in the text, so the pages carry the year and ask visitors to phone first.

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
- Are the farm figures and clients current? The newest year in the source text is 2007.
- Which certificates and permits are in force?
- Services, permits and clients are dated 2009 (footer year of the source pages); the farm figures are dated around 2007. Which are current?
