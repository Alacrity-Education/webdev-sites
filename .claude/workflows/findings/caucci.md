# caucci (SC Caucci SRL, Marghita and Otopeni)

Built on 23 December 2026 from https://caucci.ro/ (Romanian, one page).

## Original menu and where each item went

The original is a single page without a menu: the logo, a row of 11 brands with the company's role above each name, and a contact block.

| Original part | Here |
| --- | --- |
| Logo (links to the page itself) | Header logo, `/` |
| 11 brands, "agent exclusiv" or "distribuitor exclusiv pentru Romania" | The rail on `/`, in the original order, and `/marci`, grouped by role, with links to the brands' websites |
| Showroom e sede amm. | `/` and `/contact#showroom` |
| Sede sociale e legale, C.I.F. | `/contact`, "Date firmă" |
| Centralino, Marketing, Fax, Email | `/contact`; switchboard and e-mail in every footer |

The menu is flat (Acasă, Mărci, Showroom, Contact), because the original has no groups.

## Open placeholders

- Showroom: opening hours, whether a visit needs an appointment, photos.
- Brands: what each one makes, who the company sells to, how to order.

## Choices

- The pages ask visitors to phone for the current list of brands and before a visit.
- Six brands are "agent", five are "distribuitor". Headings use these words without "exclusiv". Names keep the company's spelling (BeSILENT, MARILU', AKE, LIZALU).
- What each brand makes is a question for the company. "CK" is not spelled out.
- BeSILENT is shown by name, without a link.
- Italian headings are translated: "Showroom și sediu administrativ", "Sediu social", "Centrală". Otopeni is given with its county, Ilfov.
- No photos: those of the brands belong to others. The first screen is our own drawing, a clothes rail with one garment per brand: filled for agent, outlined for distributor. The share picture is a screenshot of it (`public/caucci-share.jpg`): remake it, under a new name, when the heading changes.
- `public/logo.svg` and `public/favicon.svg` are traced from the company's logo. Black and white are its only colours.

## Questions for the company

- Which brands are current, in which role, and is the role exclusive?
- What does each brand make, who does the company sell to, and how is an order placed?
- Which phone numbers and which showroom address should visitors use?

## For the next site

- A company without photos can get a first screen drawn from its own list, if every shape is a working link. The text stays HTML; only the outline is SVG, with `vector-effect: non-scaling-stroke` so it can stretch.
- `contrast.mjs` does not see an SVG shape behind a text. Give the text the same background colour in CSS.
- One language needs no `globalNotFound`: `src/app/layout.tsx` and `src/app/not-found.tsx` are enough.
