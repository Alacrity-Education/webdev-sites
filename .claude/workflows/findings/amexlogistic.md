# amexlogistic

Amex Logistic, Bragadiru (Ilfov): road, sea and air freight, storage.
Source: https://amexlogistic.ro/, read on 23 December 2026. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Servicii | `/servicii`, first in the dropdown as "Toate serviciile" |
| Servicii > Solutii de depozitare | `/servicii#depozitare` |
| Servicii > Transport maritim | `/servicii#maritim` |
| Servicii > Transport rutier | `/servicii#rutier` |
| Servicii > Transport aerian | `/servicii#aerian` |
| Contact | `/contact` |
| "Obtine o cotatie" button | `/cotatie`, the highlighted button |

The four services share one page, in the original order: together they make one screen or two of text.

## Sources

- Phone, e-mail, address, opening hours: header, Contact, "Obține o cotație".
- Service texts: home page and the four service pages, shortened.
- The list on `/cotatie`: the fields of the firm's quote form. The button opens an e-mail with the same fields. There is no form here.
- "Ilfov" was added to the address: Bragadiru is a town in Ilfov.

## Design

- Colours come from the logo only: graphite, its light grey, white. There is no accent colour.
- `public/brand/logo.svg` is a trace of the published logo; the favicon is its globe.
- First screen: the logo's globe, turned so that Bucharest and Shanghai are both in view ("De la București la Shanghai și peste tot").
  `public/brand/glob.svg` is an orthographic projection of Natural Earth 110m land (public domain). City positions are computed, so labels are HTML placed in per cent.
- `src/components/Drawings.tsx`: one drawing for each service on one ground line; the black container is the customer's goods in all four.
- No photographs.

## Questions for the owner

- What are the full company name, tax number (CUI) and trade register number?
- Where is the warehouse, how large is it and in what conditions are goods kept?
- Which routes and countries do you serve regularly, by road, sea and air?
- Which types of goods do you accept? Do you offer customs formalities and cargo insurance?
- Do you use your own vehicles, partner carriers, or both?
- Which opening hours and reply time apply now? Which positions are open?
- Is there a general e-mail address for quote requests?
- Do you have your own photographs of the warehouse, vehicles or team?

## For the next site

- On a dark header set `--sm-bg`, `--sm-tint` and `--sm-line` too, and give focus outlines a light colour.
- A drawing placed in a grid row of fixed height needs `grid-template-rows: minmax(0, 1fr)`, or the row grows and the text beside it moves out of view.
