# ortodac

Source: https://ortodac.ro/ (robots.txt allows everything; no terms page and no reuse notice). Read on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Categorii produse: Damen, Herren | same group, `/damen`, `/herren` |
| Informații: Livrarea produselor, Documente, Cum Cumpar?, Garantii | same group and order: `/livrarea-produselor`, `/documente`, `/cum-cumpar`, `/garantii` |
| Linkuri utile: Ortopedia pediatrica, Ministerul Sanatatii, Top sanatate, Boli si tratamente Ortopedice | same group, external links; the last one opens the front page of Info-Sănătate, so it has that name |
| Linkuri utile: Sanatate.org, Ortopedie TV | not carried over |
| Contact | `/contact`; the message form is linked, not copied |
| Formular de comanda, Bestellformular (home page) | highlighted button, `/formular-de-comanda`, and the home page; the three PDFs are linked |
| Cos, Contul dumneavoastra, Autentificare | not copied: links to the existing shop from `/cum-cumpar`, `/documente` and each model |
| Monedă, Produse noi, Top vanzari, Reduceri, Cauta, Hartă site | shop functions without content of their own, not carried over |
| Language flags | the firm's own German text is the order paragraph and its PDF; both are here as a `lang="de"` section |

## Open placeholders

- Opening hours for Satu Mare and Halmeu.
- Price of the women's models. The men's price (500,00 €, with tax) is shown with a request to phone.
- Delivery time, delivery cost, delivery outside Romania.
- Length of the warranty and the warranty form.
- Explanation in words of the six measurements.
- Own photos of F0012 and B0010.
- Text about the company's history, team and workshop, for an "about" page.

## Questions for the firm

- Is 500,00 € still the price of every men's model?
- Which rule applies today to signing and stamping invoices, and which payment documents does a customer receive?

## Images

- The model photos are linked. Each file shows two views, one above the other; the cards show the lower one with `aspect-ratio: 1.4` and `object-position: bottom`. No copy is needed for that. B0014 has `zoom`, because its upper view reaches lower.
- Changed copies in `public/images/`: `f0002-853.webp` (resized) and `f0001-prim-plan.webp` (first screen: the lower view of F0001, with the bare backdrop from the B0017 photo above it).
- `masuratori.svg`: the drawing for the left foot, traced from page 1 of the Romanian form. `logo.svg`: the logo redrawn from the published 224 px file.

## For the next site

- A drawing inside the firm's own PDF form can be the best motif. Render the page at 600 dpi and trace it with `potrace`.
- When all photos share one backdrop, a crop that must grow taller can be filled from another photo's empty area.
- Text used as a React `key` ends up in the built page. Markdown in a key shows up in the `](` search although the page is right; use the index.
- Port 4731 was in use by another site and the screenshots were of that site. Ask the system for a free port.
- A photo viewer needs `html:has(dialog[open]) { overflow: hidden }`, or the page scrolls behind it. "Înapoi" reads as "go back": use "Anterior" and "Următor".
