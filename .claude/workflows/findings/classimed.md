# classimed

Source: https://classimed.ro/ (read on 23 December 2026). One page in Romanian, no menu, plus one PDF announcement.
No robots.txt (404), no terms page; the footer has the usual "Toate drepturile rezervate" line, without a ban on reuse. Base: the messystech skeleton (Next static export, plain CSS, `SiteMenu`).

## Original content and where each item went

| Original (order of the page) | Here |
| --- | --- |
| Title "Gamă completă de consumabile și echipamente medicale" | Home, first screen |
| Text about the company | Home (first paragraph), `/despre-noi` (both) |
| Offer form ("Cere oferta") | Linked on Home and `/contact`, on the service the company uses; not copied |
| Contact details | `/contact`, header, footer |
| Seven product groups | Menu "Produse" (dropdown), `/produse` with one section per group, cards on Home |
| Anunțuri (one PDF) | `/anunturi` |
| PNRR banner | Home and `/anunturi`, linked to the same post |
| Facebook icon | Left out: no address of a company page |

## Content choices

- Product lines are copied line by line. Spelling used here: tărgi, detergenți lichizi, oxigen activ, Timișoara. The price remark in the line about dosing stations is left out.
- "direct", "furnizor RO" and "custodie" are the company's own notes and stand beside each product.
- Address: the one on the home page, Calea Lugojului 134/8. The 2022 announcement has another one (Bd. Take Ionescu 42), not shown.
- CUI and registration number come from the announcement of 14.04.2022.
- Year: only the company's sentence about 2011 is used.
- The logo is traced from the published picture. The drawings are our own.

## Placeholders

- Opening hours.
- Models, brands and data sheets; what "direct", "furnizor RO" and "custodie" mean for an order; delivery terms.
- Brands represented, certificates and approvals, photos of products and premises.
- Name, value and period of the PNRR project.

## Not checked

- `mfe.gov.ro` answers 403 to scripts; Instagram and Google Maps are not requested. Open these links by hand.

## For the next site

- `src/components/Request.tsx`: ticked lines of a list become one e-mail. One client component around server-rendered checkboxes, no storage.
- A drawing whose pole and floor run past its frame (`overflow: visible` in a section with `overflow: hidden`) fills any width; below 896 px it needs its own ceiling, or the pole crosses the buttons.
- Short one-page sources: groups as anchors in the dropdown, not seven thin pages.
