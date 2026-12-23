# conemixt (CONEMIXT S.R.L., Hărman, Brașov county)

Source: https://www.conemixt.ro/ (read on 23 December 2026), Romanian and English. Parts, equipment and service
for Caterpillar construction machinery, forklifts and industrial engines.

## Original menu and where each item went

| Original (RO / EN) | Here |
| --- | --- |
| Acasa / Home | `/`, `/en` |
| Motoare Industriale / Industrial Engines | `/motoare-industriale`, `/en/industrial-engines` |
| Produse / Products (dropdown) | dropdown; its own page is the first entry, `/produse`, `/en/products` |
| – Piese de schimb / Mechanical Parts | `/produse/piese-de-schimb`, `/en/products/mechanical-parts` |
| – Piese de uzura / Miscellaneous Parts | `/produse/piese-de-uzura`, `/en/products/wear-parts` |
| – Echipamente de productie / Production Equipments | `/produse/echipamente-de-productie`, `/en/products/production-equipment` |
| – Filtre BALDWIN | `/produse/filtre-baldwin`, `/en/products/baldwin-filters` |
| – Trenuri de rulare / Undercarriage | `/produse/trenuri-de-rulare`, `/en/products/undercarriage` |
| Servicii / Services | `/servicii`, `/en/services` |
| Contact | `/contact`, `/en/contact`; the company form is linked, not copied |
| Despre Conemixt (top link) | in the menu, `/despre-conemixt`, `/en/about-conemixt` |
| Harta Site (top link) | the footer lists every page |

## Choices

- First screen: a drawn excavator (`src/components/Machine.tsx`). White marks what the company supplies, and each white
  part is a link. Inner pages keep only their own part white. The published photos are small, so they stay at their own size.
- Colours and the slanted bars come from the logo, which is redrawn as SVG from the published picture.
- E-Cotații keeps the company's route: an e-mail to sales@conemixt.ro with the category in the subject. Parts can also be
  ticked (`src/components/Quote.tsx`); the list goes into the text of that e-mail, or is copied. Nothing is sent from the page.
  The lines to fill in (machine, reference, company, fiscal code, phone) follow the company's form, plus machine and reference.
- Parts lists are data in `content/catalog/`, in both languages. The English lists are translated from the Romanian ones.
- Finding a Baldwin equivalent is offered by e-mail.
- Street address, fiscal code and trade register number come from the ISCIR authorisation of 14 May 2009 published by the
  company, so the pages ask visitors to phone first. The authorisation itself is not reproduced.
- Delivery times and the engine kit warranty carry a request to confirm them.

## Placeholders on the site

- Opening hours (`/contact`)
- ISCIR authorisation in force (`/servicii`)
- History, team and photos (`/despre-conemixt`)

## Questions for the company

- What is the current address of the office, and where is the engine workshop?
- What are the opening hours?
- Which ISCIR authorisation is in force (number, scope, validity)?
- Do the quote and delivery times (24 hours, 48 hours, 5–10 days) apply to forklift parts too?
- Which Detroit Diesel engines do you cover, and which types of breakers and protection parts do you supply?
- Do you also supply used and rebuilt parts?
- What should a quote request contain?

## For the next site

- Two languages with separate root layouts: `src/app/(ro)`, `src/app/(en)/en/[[...slug]]`, `global-not-found.tsx` with
  `experimental.globalNotFound`. `getTwins()` pairs pages by `key` and fails the build when a translation is missing.
- Words in CSS `content` with `:lang(en)` avoid passing the language to every small link component.
- A picture whose links are repeated as text beside it: `tabIndex={-1}` on the picture's links, `aria-hidden` on the SVG.
