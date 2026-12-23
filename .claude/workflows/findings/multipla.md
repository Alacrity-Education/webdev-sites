# multipla

Source: https://multipla.ro/ (Romanian only; read in December 2026). Facts come from the home page, the contact page and
the 11 scans on the certificates page.

## Menu

The original has a top bar and, on the home page, a side list with two headings. The side list became the "Lucrări" dropdown,
with the same headings and labels inside it.

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Produse | `/produse`: `#semnale-luminoase`, `#placi-autostop`; "Stâlp electricitate" is a placeholder |
| Certificări | `/certificari`: seven groups of documents, 11 linked scans |
| Despre noi | `/despre-noi`: text of the original home page |
| Contact | the highlighted button, `/contact` |
| Construcții montaj: Automatizări, Telecomunicații | `/lucrari#automatizari`, `/lucrari#telecomunicatii` |
| Industrie: Cale ferată | `/lucrari#cale-ferata` |

The search box and the exchange-rate box are not carried over.

## Placeholders and questions for the firm

- Which authorisations, agreements and certificates are in force now (`/certificari`)?
- Which products are made now, in which variants, with what delivery times? Description of the electricity pole (`/produse`)?
- What do the automation and telecom works include? Which works, places, years and beneficiaries may be shown (`/lucrari`)?
- Photos of the team, the workshop and the works (`/despre-noi`)?
- Working hours (`/contact`)? Is the work site on DN 26, km 2 (from the certificates of 2010) still in use?
- Which phone numbers and e-mail address should customers use?
- Are the part names beside the drawing on the front page right?

## Choices

- Certificates carry their years in the headings and their written validity in each row, with a request to phone for the current ones.
- Technical data are dated 2010, the year of the annexes they come from.
- The scope of the railway works is worded as in the authorisation of 2009 and the agreement of 2011, in the past tense.
- Only the general e-mail address is shown.
- The first screen is a drawing, made from the firm's own technical drawing of a signal.
- Conditions written on a document (yearly visa, one approval per product) stand beside its dates.

## For the next site

- `src/components/SignalDrawing.tsx`: the firm's drawing of a light signal, redrawn as SVG in its own coordinates from a copy enlarged four times.
  The part names are from the annex to certificate OT 176/2010; five that can be recognised in the drawing were used. Phones show the upper half, without names.
- The logo's lettering was traced with `potrace` after enlarging it 12 times; `-u 1` keeps the path short.
- `src/blocks/Documents.tsx`: certificates with number, dates, scope and small linked scans; without scans it is the overview on the front page.
- The model for the file structure was `amperproiect`.
