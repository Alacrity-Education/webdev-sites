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

- Year of each work.
- The company's role at Imobil rezidențial and Parcare subterană, marked "De completat" on the home page and on both project pages.
- Certificates in force today.
- Founding year, tax code, registration number.
- Fax number, opening hours.

## Notes

- Residence 5: the building height is the one from the portfolio.
- Foișorului Residence: 115 apartments and 11.000 mp, from the portfolio.
- Address: nr. 23, from the contact page.
- Partner names are plain text, without links.
- Photos are linked and shown near their own size (440 to 676 px); there is no full-width photo.
- The offer button opens an e-mail with the headings of the official form already written.
- The logo is redrawn as SVG from the published PNG. The first screen repeats its M and P: a lime block with round top corners and a photo with round right corners. The share picture (`public/multipartener-og.png`) uses the same shapes.
- Lime (#bcd105) only carries dark text; on white it is used for marks and lines, never for letters.
- Code started from the `buildeco` branch. New blocks: `Register` (one line per work: size and role, stacked on phones), `Pair` (during and after), `Services`, `Areas`, `Columns`, `Figure` (a picture at its own size beside the same facts as text), `Pager`.

## Questions for the company

- What was the company's role at Imobil rezidențial and Parcare subterană?
- Foișorului Residence: which areas should be shown for homes, technical rooms and parking?
- Which certificates are in force today?
- Which partners should be linked, and to which addresses?
