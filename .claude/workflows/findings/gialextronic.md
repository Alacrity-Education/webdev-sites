# gialextronic

Source: https://gialextronic.ro/ (Romanian only, five pages, read in December 2026).

## Menu

The original menu is flat, so this one is too. Same labels, same order.

| Original | Here |
| --- | --- |
| ACASA (`index.html`) | `/` |
| DESPRE NOI (`despre_noi.html`) | `/despre-noi` |
| SERVICII (`servicii.html`) | `/servicii`, the 12 services in five groups with `#anchors` |
| PORTOFOLIU (`clienti.html`) | `/portofoliu`: clients first, then the captioned photos from the page headers |
| CONTACT (`contact.html`) | `/contact`: phone, fax, two e-mail addresses, address. Messages go by e-mail; there is no form |

## Choices

- The attestation is mentioned for execution and testing.
- "Toate zonele din Galați" is the firm's own wording for the area it covers. No 24-hour service is claimed.
- Clients are listed as text, without links, headed "de-a lungul timpului"; ELECTRICA MUNTENIA NORD is left out.
- Photos of the company cars are not used.
- Pages that give contact data or services ask visitors to confirm by phone.

## Questions for the firm

- Which ANRE attestation is in force, with type, number and validity?
- Which working hours apply, and which hours for urgent faults?
- Which clients may be named today?

## For the next site

- A form on a linked page can be served by another website: request its address too before linking to it.
- Originals are 466 px wide: use them in cards and beside text, at most at their own size, and draw the first screen instead. `src/components/PowerLine.tsx` is one SVG that keeps its scale and runs past the edges; `--w` and `--c` in `globals.css` choose which part a phone shows.
- `public/images/electrician-tablou.webp` is a crop of `image/poza03.jpg`; all other photos are linked.
- Logo in `src/components/Logo.tsx`: arc redrawn, letters from Liberation Sans outlines, coloured by CSS.
- The menu fits from 1024 px with five short items and the phone button.

## Share picture

`public/og.jpg` (1200 x 630) is a capture of the first screen, named in `src/utilities/siteMetadata.ts` for every page.
