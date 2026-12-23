# classimed

Source: https://classimed.ro/ (read on 23 December 2026). One page in Romanian and one PDF announcement.
robots.txt answers 404; the footer has the usual "Toate drepturile rezervate" line. Base: the messystech skeleton (Next static export, plain CSS, `SiteMenu`).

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
| Facebook icon | Left out until the company gives its address |

## Content choices

- Product lines are kept line by line, with Romanian letters (tărgi, detergenți lichizi, oxigen activ, Timișoara). The line about dosing stations has no price remark.
- "direct", "furnizor RO" and "custodie" are the company's own notes and stand beside each product.
- Address: the one on the home page, Calea Lugojului 134/8.
- CUI and registration number come from the announcement of 14.04.2022.
- Year: 2011, from the company's text.
- The logo is traced from the published picture. The drawings are our own.

## Placeholders

- Opening hours.
- Models, brands and data sheets; what "direct", "furnizor RO" and "custodie" mean for an order; delivery terms.
- Brands represented, certificates and approvals, photos of products and premises.
- Name, value and period of the PNRR project.

## Not checked

- `mfe.gov.ro` answers 403 to scripts; Instagram and Google Maps are not requested. Open these links by hand.

## Questions for the company

- Is Calea Lugojului 134/8 the address for visits and deliveries, and is Bd. Take Ionescu 42 still used?
- What do "direct", "furnizor RO" and "custodie" mean for an order?
- Which address does the company's Facebook page have?
- What are the name, value and period of the PNRR project?

## For the next site

- `src/components/Request.tsx`: ticked lines of a list become one e-mail. One client component around server-rendered checkboxes, no storage.
- A drawing whose pole and floor run past its frame (`overflow: visible` in a section with `overflow: hidden`) fills any width; below 896 px it needs its own ceiling, or the pole crosses the buttons.
- Short one-page sources: groups as anchors in the dropdown, not seven thin pages.
