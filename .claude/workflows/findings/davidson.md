# davidson (Davidson SRL, 1 Decembrie, Ilfov)

Source: https://davidson.ro/. Read: the Romanian and English pages and the 28 van brochures (PDF, 2013–2014).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | logo, `/` |
| Produse | Produse > Toate produsele, `/produse` |
| three buttons under the menu: Incinte izoterme autoutilitare, Suprastructuri, Carosări speciale | Produse > the same three, `/incinte-izoterme`, `/suprastructuri`, `/carosari-speciale` |
| the row of 11 makes | Produse > Incinte izoterme pe mărci, `/incinte-izoterme/<marca>` |
| Servicii | `/servicii` |
| Clienți | `/clienti` |
| Atestări | `/atestari` |
| Galerie foto (four groups) | Galerie foto > four pages, `/galerie-foto/...` |
| Noutăți | `/noutati` |
| Contact | `/contact` |
| RO, EN | the same switch; every page exists in both languages |
| IT, FR | footer, "Limbi": links to the company's own pages |

## Choices

- The tables of the 28 brochures are data: `content/globals/models.json`. It feeds the make pages, the search by load and
  the drawing of five cargo spaces at one scale. Pages show "broșură din 2013" or "2014" and a request to phone.
- Each brochure is linked. Repeated text of the brochures (insulation, options) stands once, in `content/globals/build.json`.
- Footnotes of the brochures became a row of their own: maximum authorised mass per version. Where a version has no figure, the row says "nespecificat".
- Certificates are listed by year as an archive, as text, with links where a document can be opened.
- Clients are names only. No links to their websites.
- The numbers to call are those on the Contact page; the brochure links say so.
- Model photos: cropped copies, all on the same white tile (`public/images/modele/`). All other photos are linked. The Transit Farma shows the picture of the Transit.
- Logo traced from the copy in the brochures. For a cyan logo, trace the red channel: grey leaves holes in the light parts.

## Technical notes for the next site

- Two root layouts, `src/app/(ro)` and `src/app/(en)/en`, with `global-not-found.tsx`; the language switch reads a table of pairs.
- Read brochure tables with `pdftotext -layout`, then check that every row has as many values as the first row, and look at
  the page picture where a row is short: an empty cell shifts the values.
- Tables with 5 to 8 versions: a real table from 1024 px, one expandable list per version below that.

## Open placeholders

- Opening hours of the workshop.
- Certificates and authorisations in force.

## Questions for the company

- Which opening hours apply?
- Which certificates and approvals are in force, and until when?
- Which van models and brochures should be shown?
- Which telephone numbers should visitors call?
- What is the relation between Davidson SRL and Termotop Prod SRL, and which name goes in the footer?
- Which recent projects, news and clients can be shown? Are larger photos available?
- What is the maximum authorised mass of the longer Berlingo and Partner?
- Which thermal figure and ATP classes should be shown for truck bodies?
