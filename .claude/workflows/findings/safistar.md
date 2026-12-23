# safistar

Prototype for SC SAFI-STAR SRL, Vaslui. Source: https://safistar.ro/.

## Original menu and where it went

Flat, four items, kept in the same order with the same labels (with diacritics).

| Original | Here |
| --- | --- |
| Home: "Compania" | `/#compania`, `/#lucrari` |
| Home: price offer | `/furnizare#preturi` |
| Furnizare: Contracte Furnizare | `/furnizare#contracte`, links to the documents |
| Furnizare: Legislație (13 items) | `/furnizare#legislatie`, links; "Regulamentul de măsurare" is named, to be asked for by phone |
| Furnizare: Prețuri Gaze Naturale | `/furnizare#preturi` |
| Rapoarte (7 documents) | `/rapoarte` |
| Informații: factura | `/informatii#factura`, `#plata`, `#intarziere` |
| Informații: schimbarea furnizorului | `/informatii#schimbare` |
| Informații: soluționarea plângerilor | `/informatii#plangeri` |
| Header and footer: contact, company data | `/contact`, added to the menu |

## Which source was used

- Contact and company data: the header and footer of the website. Postal code: the letterhead of the price offer.
- Contract conditions: the standard offer of 2022. No prices are shown: visitors are asked to request the price offer in force.
- The licence stands with its number only, next to the request for the licence in force. The fax number is marked as open.
- Payment and late payment: the bill information (February 2022). Change of supplier and complaints: documents of August 2021.
- Only company contacts are shown.

## Questions for the firm

- What are the opening hours of the office and of the cash desk?
- Which number should customers call for a gas leak?
- What is the price offer in force, for which distribution networks, and is VAT included?
- Can the firm send the supply licence in force?
- Which ISO certificates are in force, with number and date?
- Which fax number should be shown, if any? Is there a mobile number for customers?
- Which supply contracts, payment terms and steps for changing supplier apply?
- Which documents does a company need for a contract?
- Which electrical and building works can be shown, and with which authorisations?
- How many people work here, and how much gas is supplied in a year?
- Which reports after 2021 can be added? Which "Regulament de măsurare" should be linked?

## Open placeholders

Works and authorisations (home), new reports (`/rapoarte`), price offer in force (`/furnizare`), opening hours, fax and the gas emergency number (`/contact`).

## Notes for the next site

- No photographs are used. The first screen uses the motif of the logo: a line that carries a flame and breaks into lightning. The flame is traced with `potrace` from the drawing in the website's footer; the lightning is an inline SVG whose last line simply continues past the right edge of the screen.
- Straight letters of a small logo are quicker to draw by hand on the traced outline; only the round letters and the slogan are traced.
- `Table.tsx` stacks tables with three columns on phones. `Steps.tsx` shows numbered steps for two kinds of customers.
- `Md.tsx` also keeps "a 31-a zi" on one line; in narrow table columns it broke after the hyphen.
- Read scanned documents as pictures with `pdftoppm`.

## Share picture

`public/og.jpg` (1200 x 630) is a capture of the first screen, named in `src/utilities/siteMetadata.ts` for every page.
