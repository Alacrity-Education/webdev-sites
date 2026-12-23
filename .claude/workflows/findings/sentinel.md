# sentinel

Source: https://sentinel.ro/. Small static site in Romanian: a home page with three
fields of work, and a laboratory section with its own menu and a left column.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Aparatura stomatologica | Aparatură stomatologică (dropdown), `/aparatura-stomatologica` |
| Aparatura stomatologie (LightWalker) | `/aparatura-stomatologica#lightwalker`, with a link to the brochure |
| Aparatura medicala | Aparatură medicală (dropdown), `/aparatura-medicala` |
| Analizoare, Hematologie: Mindray BC 3200, BC-5500 | `/aparatura-medicala/mindray-bc3200`, `/aparatura-medicala/mindray-bc5500` |
| Analizoare, Biochimie: Pointe 180 II, BS-300 | `/aparatura-medicala/pointe-180-ii`, `/aparatura-medicala/mindray-bs300` |
| Consumabile si reactivi: Reactivi de hematologie (3 pages) | `/consumabile-reactivi#hematologie` |
| Consumabile si reactivi: Sange control, Fiole | `/consumabile-reactivi#sange-control` |
| Consumabile si reactivi: Reactivi biochimie (2 pages) | `/consumabile-reactivi#biochimie` |
| Service specializat | `/service` |
| Certificate si autorizatii | `/certificate`, linked to the PDF files |
| Sisteme de securitate | `/sisteme-de-securitate` |
| Contact | `/contact` |

## Content choices

- The home page keeps the choice between three fields of work. Colours: the logo's slate blue and one yellow from the
  security section. Motif: the logo's three beams, each ending on one field.
- Main phone: 0743 390 248, the number given for every field. The other numbers stand under their own field.
- Laboratory data is shown with the year 2010, with a request to phone. The list of serviced analyzers is marked "listă fără an", the LightWalker brochure with 2011.
- The three fields of work are text cards under the beams, without photos.
- Both packaging lists (2010) are shown as tables and linked as PDF.
- Documents are named after what each file holds, with the date in the file.
- Two fax numbers: 0264 450 733 for the laboratory, 0372 895 281 for dental equipment and security.
- The 12-month warranty is shown only on the BC3200 page, with the 2010 data it belongs to.
- Bank accounts are left out: not needed to ask for an offer.

## Open placeholders

- CUI and trade register number.
- Opening hours.
- List of dental equipment.

## Questions for the firm

- Which phone and fax numbers should visitors use, and for which field?
- Which analyzers, reagents, dental equipment and brands should the site show?
- Which photos of the company, its work or its equipment may be used?
- Which analyzers does the service cover?
- Which warranty applies to new equipment?
- Which documents and authorisations are in force? Should documents for Coulter Onyx training and M-50 reagents be added?
- Which brands of alarm, video and access control systems are installed, and is there a licence to mention?
- Should bank details appear on the contact page?

## For the next site

- Zilla Slab has old-style figures by default: "BC5500" looked like "BCssoo". Set `font-variant-numeric: lining-nums`.
- Source Sans 3 from Google Fonts has ¹ ² ³ but not ⁹: write powers with `<sup>`.
- Tables from a PDF: `pdftotext -layout`, then split at two or more spaces and assert the number of columns.
- Column widths set for wide tables also apply to stacked cells: reset them to `width: auto` on phones.
- `data-label` on each cell lets three- and four-column tables stack on phones without a second markup.
