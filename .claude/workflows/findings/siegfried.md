# siegfried

Source: https://siegfried.ro/ (read on 23 December 2026). Static site in Romanian, 3 pages.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| DESPRE (`index.html`, also the home page) | `/despre`, full text; the home page `/` takes two sentences from it |
| PRODUSE (`produse.html`) | `/produse`, the same seven lines in the same order; also the row of drawings on the home page |
| CONTACT (`contact.html`, with a message form) | `/contact`; the form is replaced by a message that opens in the visitor's e-mail program |
| "Contact rapid" block under the texts | Footer of every page |

The original menu has no groups, so there are no dropdowns.

## Content choices

- Only the seven kinds of materials are published. No brands, products or prices were added.
- The quality system sentence stands only on `/despre`, in the firm's words. "SRNE" is written "SR EN".
- Both addresses stand under "Punct de lucru".
- All links go to siegfried.ro.
- The footer has a copyright line; no ban on reuse was found.
- The company name is written as on its site.
- The logo is redrawn as SVG lines (`public/siegfried.svg`). The drawings are our own.

## Placeholders

- Opening hours, and what is found at each address.
- Products, brands, prices and photos of each kind. `/produse` says that the drawings belong to this proposal.
- Current quality certificate (number, issuer, validity).
- Company data: registered office, CUI, trade register number.

## For the next site

- A logo made of even strokes is quicker to redraw by hand as SVG lines than to trace: take the coordinates from an enlarged copy and compare the two pictures one above the other.
- One line that runs through a grid of drawings: one SVG per cell with `overflow: visible`, the line longer than the cell, and `overflow-x: clip` on the band. Line ends needed only on narrow screens are hidden by CSS.
- `:target` does not follow the client-side navigation of `next/link`. Use a plain `<a>` for links to a section that should be marked.
- `serve.mjs` on a busy port shows another site: ask the system for a free port.

## Questions for the company

- Which quality certificate is in force: number, issuer, validity?
- What do visitors find at each of the two addresses, and when is each open?
- Which products, brands and photos should each kind of material show?
- Which registered office, CUI and trade register number should the page give?
