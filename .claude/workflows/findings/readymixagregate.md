# readymixagregate

Redesign prototype for READYMIX AGREGATE SRL, producer of ballast and sorted aggregates: head office in Oradea, gravel pits at Zimandu Nou (Arad) and Codlea (Brașov). Source: https://www.readymixagregate.ro/ (Romanian and Hungarian), December 2026.

## Original menu and where each item went

The original menu is flat, so this one is too.

| Original | Here |
| --- | --- |
| Home / FŐOLDAL | `/`, `/hu`: sorts, pits, company, photos, news |
| Compania / CÉG | `/compania`, `/hu/ceg`, with the public notice (`#anunt-public`, `#kozlemeny`) |
| Produse / TERMÉKEK | `/produse`, `/hu/termekek` |
| Norway Grants | `/norway-grants`, `/hu/norway-grants`: project data, both press releases word for word, both logos |
| Media | covered by the photo gallery and the Norway Grants page |
| Galerie foto / KÉPEK | `/galerie-foto`, `/hu/kepek` |
| Minőségpolitika (Hungarian menu) | `/hu/termekek#minoseg`; in Romanian the quality placeholder on `/produse` |
| Contact / KAPCSOLAT | `/contact`, `/hu/kapcsolat`; the form is a link to the company's form |
| Footer: Termeni și condiții, Politica cookie, Avertizor | footer, links to the company's pages |

## Placeholders

- Loading days and hours at both pits (contact page).
- Declarations of performance and test reports for each sort (products page).
- A photo of the Codlea pit (contact page).

## Questions for the firm

- What are the loading days and hours at each pit?
- Which sorts are available at Zimandu Nou, and which at Codlea?
- Is transport offered?
- Which declarations of performance apply now?
- Are the contacts of both pits current, and which number should customers call first?
- What is the current stage of the photovoltaic park in Dâmbovița county?
- Is the Hungarian version still wanted, and who answers in Hungarian?

## Decisions

- The Hungarian pages are translated from the Romanian ones, so both languages give the same facts. Official notices stay in Romanian, marked `lang="ro"`.
- Notices about the environmental procedure and the funded project are copied word for word, without added diacritics. The short project table uses the figures of the closing press release.
- The number in the header is the dispatch office at Zimandu Nou; the text says so where Codlea is meant.
- Published roles, phones and e-mail addresses are shown without staff names.
- Sorts, contacts and pits are stored once, in `content/globals/company.json`, and used by every page and by the footer.
- The gallery leaves out one photo with a readable number plate.

## Notes

- The logo is traced with `potrace` from a larger published copy; the rhombus is drawn as geometry. The rhombus is the only motif: grains drawn to one scale (`src/components/Grain.tsx`), map marks, the edge of the first screen.
- The photos are at most 750 px wide, so the first screen keeps the photo at that size beside a flat colour panel instead of stretching it.
- Two photos are cropped copies, because the published files have a frame or a label inside the picture. The two funding logos are embedded in the source page and have no address to link to.
- The outline of Romania comes from Natural Earth (public domain, `world-atlas` package); the pits stand at the positions of the company's own map, Oradea at the town.
- Two languages: one root layout each (`src/app/(ro)`, `src/app/(hu)`), one shared `Shell`, and `global-not-found.tsx`. Each page file names its counterpart in `other`, which the language link uses.
- The bar needs 1360 px with seven Hungarian items, a language link and a phone button.
- Page structure started from the `vasistas` branch.
