# multipartener

Redesign prototype for Multipartener Construct (SC MULTIPARTENER SRL), builder and developer, București. Source: https://multipartener.ro/ (five pages, Romanian, read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Logo, home page | `/`: first screen, all nine works with their figures, kinds of work, Vila Predeal, contact |
| Companie | `/companie`; the four tabs of the original home page are here in full (`#constructii-civile`, `#constructii-industriale`, `#amenajari-interioare`, `#arhitectura-si-design`), with quality and certificates |
| Portofoliu | `/portofoliu`, same nine works in the same order; each photo stack is now a page, `/portofoliu/<name>` |
| Parteneri | `/parteneri` |
| Contact | `/contact`: phones, e-mail, address, link to the official form |

The original menu is flat, so there are no dropdowns. The highlighted button is the phone number.

## Open placeholders

- Year of each work; which apartments are still for sale.
- The company's role at Imobil rezidențial and Parcare subterană: the source does not state it. Marked "De completat" on the home page and on both project pages.
- Certificates: only the 2010 numbers are published. Current validity is to be confirmed.
- Founding year ("peste 15 ani" of experience has no date), tax code, registration number.
- Fax number, opening hours.

## Notes

- Residence 5: the official home page says P+5, the portfolio says 2S+P+4E+5R+6R. The portfolio is used and the page says so.
- Foișorului Residence: "peste 100" apartments on the official home page, 115 in the portfolio. 115 is used. The sentence about its areas is quoted as published, because it can be read in two ways.
- Address: nr. 23, from the contact page. The number on the certificate pictures is different and not readable with certainty.
- Partner names have no links: some of the addresses do not open or lead to another company's site. No text or photo comes from those sites.
- Photos are 440 to 676 px wide (one is 1024). None is shown much larger than it is, and there is no full-width photo. All are linked over https. Three were left out: a person inside a home, and two of parked cars.
- The offer button opens an e-mail with the headings of the official form already written.
- The logo is redrawn as SVG from the published PNG. The first screen repeats its M and P: a lime block with round top corners and a photo with round right corners.
- Lime (#bcd105) only carries dark text; on white it is used for marks and lines, never for letters.
- Code started from the `buildeco` branch. New blocks: `Register` (one line per work: size and role, stacked on phones), `Pair` (during and after), `Services`, `Areas`, `Columns`, `Figure` (a picture at its own size beside the same facts as text), `Pager`.
