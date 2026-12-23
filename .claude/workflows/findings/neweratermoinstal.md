# neweratermoinstal

Prototype for New Era Termo-Instal, Ploiești. Source: neweratermoinstal.ro (read 23 December 2026):
home page, Produse, Servicii and Contact.

## Original menu and where it went

Five items, same order and labels. The product categories stood in a list beside the page; here they are the dropdown.

| Original | Here |
| --- | --- |
| Despre noi (the home page) | `/` for the presentation, `/despre-noi` for company details, clients and suppliers |
| Produse, with its list of categories | `/produse`, dropdown with six groups |
| Servicii | `/servicii` |
| Servicii: Clienți, Furnizori | `/despre-noi#clienti`, `/despre-noi#furnizori`, linked from `/servicii` |
| Cariere | `/contact#cariere`; the original page was not read |
| Contact, with an order form | `/contact`; `/produse#comanda` opens an e-mail with the same fields |

## Decisions

- The two published lists of categories are joined into six groups. Entries that name the same thing
  appear once: radiatoare and calorifere, centrale, boilere, panouri solare.
- The company's name is written "New Era Termo-Instal". The legal form is not shown.
- "Domenii" on `/despre-noi` is the line of text in the company's logo.
- The authorisation numbers carry a request to ask for the current document.
- Brands stand only beside the supplier they belong to.
- The official address in the footer is plain text, as the brief asks.
- No photographs. The first screen is our own drawing.

## Placeholders

- Presentation and history of the company
- Date and validity of the ISCIR authorisations
- Brands, models, photographs and prices
- Opening hours
- Open positions

## Questions for the firm

- Which authorisations are in force, and until when?
- Which brands and models do you sell now?
- Which clients may be named, and for which works?
- What are the opening hours, and in which area do you work?
- Is 0344 118 897 for calls, for fax or for both? Which number should be called first?
- Are there open positions?

## Notes for the next site

- `src/components/Schema.tsx` is a heating system as inline SVG, in a wide and a tall layout. CSS shows one of them
  (`display: none` also hides the other from screen readers). Each part is a link to its group of products.
- The logo is redrawn: Liberation Sans Bold has the proportions of Arial Bold, so letters from the font
  fit a small picture better than a trace. The line of services under the name is left out, it is not readable in the bar.
- Skeleton (menu, blocks, JSON reader) taken from `site/sistemgas`.
- `public/og.jpg` is a capture of the title and the drawing.
