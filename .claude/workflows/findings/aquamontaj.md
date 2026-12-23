# aquamontaj

Prototype for AQUA - MONTAJ SRL, București. Source: https://www.aquamontaj.ro/ (read 23 December 2026), Romanian and English versions.

## Original menu and where it went

Flat, four items, kept in the same order with the same labels, in both languages.

| Original | Here (ro) | Here (en) |
| --- | --- | --- |
| Home icon | `/` (the name in the bar) | `/en` |
| Profil | `/profil` | `/en/profile` |
| Portofoliu | `/portofoliu` | `/en/portfolio` |
| Produse | `/produse` | `/en/products` |
| Contact | `/contact` | `/en/contact` |
| Language flag | "English" / "Română" in the menu, to the same page | |

## Decisions

- The portfolio is grouped by kind of work (drinking water, district heating, irrigation and dams, tanks). Every work is here once.
- The pipe on the home page places four works on the water supply of Bucharest by kind: source, treatment, pumping, network. It does not say that the four are connected.
- Colours: navy #000066 and red #e41313 from the company's website. The name is drawn as outlines from the free font C059 Bold (`public/aqua-montaj-alb.svg`). The three red arrows come from the headings of the company's website.
- All 12 photographs are linked and not enlarged.
- Telephone numbers are written with the Bucharest prefix.
- The pages ask visitors to request the documents in force and to call first. Quality system and authorisation stand under "Din prezentarea firmei (2006)".

## Open placeholders

- working hours; tax number and trade register number (Contact)
- number and validity of the quality certificate and of the ISCIR authorisation (Profil)
- years of the works (Portofoliu)

## Questions for the owner

1. Are 021 250 30 73 and 021 250 67 12 the right numbers, and which one is the fax?
2. Which certificates and authorisations are in force, with number and date?
3. In which years were the works carried out, and which newer ones should be added?
4. What is the exact name of the general contractor for the Valea Jiului work?
5. Which tank sizes and variants are made now?
6. Are larger copies of the photographs available, and may each be captioned with its place?

## For the next site

- Two languages with one page table: each page in `content/pages/` has `lang`, `slug` (the full address) and `other` (the same page in the other language); the language link and `hreflang` read them.
- `src/app/global-not-found.tsx` with `experimental.globalNotFound` gives the Romanian 404 page with two root layouts.
- A photo column as wide as the largest photograph (663 px) looks better than a full-width picture.
- `src/blocks/RenderBlocks.tsx` holds all blocks in one file: pipe (`route`), `list`, `products`, `works`, `facts`, `call`, `placeholder`.
