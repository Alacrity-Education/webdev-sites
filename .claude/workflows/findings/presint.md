# presint (PRESINT COM SRL, Brăila)

Source: https://presint.ro/, read on 23 December 2026. Five pages here; Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Produse, with its side menu Piese, Curele, Rulmenți, Anvelope, Filtre | "Produse" dropdown: `/produse` and its sections `#piese`, `#curele`, `#rulmenti`, `#anvelope`, `#filtre` |
| Parteneri | `/parteneri` |
| Contact | `/contact`; the form is linked, not copied |
| GDPR (link on the home page) | `/gdpr`, in the footer |
| ANPC badge | footer link |

Baling twine, chains and lubricants are named in the strip under the header of the source; they have a section of their own, `/produse#sfoara`, which is also the last entry of the dropdown because the shelf on the home page shows it.

## Choices

- Code skeleton from `site/agrimex`; menu from `parts/`. Own blocks: `Groups`, `Brands`, `Call`, `CountyMap`.
- First screen: a drawn parts shelf (`src/components/Parts.tsx`) whose paper tags lead to the product groups.
- The wordmark is redrawn as geometry in `src/components/Logo.tsx`; colours come from it and from the banner.
- Three photos of the shelves are linked and never shown above their own size. Makes and dealers are text, not logos.
- "Piese pentru aceste mărci" joins the list on the home page of the source with the one on its parts page.
- County outlines: Natural Earth (public domain), cut to the south-east and rounded to one unit. Ilfov is a ring, so its name stands outside.
- The e-mail button opens a message with the fields of a request already listed.

## For the next site

- A small pixel logo made of straight strokes is quicker to redraw by measuring an 8x copy than to trace: potrace rounds the corners.
- Objects drawn to stand on one line (y = 200) can be reused on any page with a coloured border as the shelf.

## Questions for the company

- Opening hours?
- Fiscal code and trade register number?
- For which producers is the firm dealer or representative today, and which makes are in stock?
- Which counties are served today?
- Years of experience, or the founding year?
- Is service done in a workshop or at the customer's farm? Delivery terms?
- Which agricultural machines are sold, if any?
- Larger photos of the premises and the stock; a vector file of the logo?
