# ecoroiscert

ECOROISCERT SRL, Iași: control body for organic farming, code RO-ECO-022. Romanian only.
Sources: the pages of https://ecoroiscert.ro/ (home, Despre noi, Certificate, Operatori certificați, Documente with Proceduri,
Ghiduri and Formulare, Legislație, Legături utile, Contact) and the list of controlled clients (`/certificate/_LCC.pdf`, 10.12.2025).

## Menu: where each item went

| Original | Here |
| --- | --- |
| Acasă | `/`, linked from the logo and the footer |
| Despre noi | `/despre-noi` |
| Certificate | `/certificate` |
| Operatori certificați | `/operatori-certificati` |
| Documente: Proceduri, Ghiduri, Formulare | dropdown "Documente": `/documente#proceduri`, `#ghiduri`, `#formulare` |
| Plan tarifar (on the home page) | `/documente#plan-tarifar`, also on the home page |
| Legislație | `/legislatie`, sections `#comunitara` and `#nationala` |
| Legături utile | `/legaturi-utile` |
| Contact | `/contact` |

## Decisions

- `robots.txt` excludes `/images/`, where the documents, certificates and pictures are. They are linked, and were not opened, copied or shown. The site has no photographs for that reason.
- The four leaves of the logo stand for the four fields of certification: the first screen (`src/components/Leaves.tsx`) and the section "Ce certificăm" use the same colours and signs. The logo is redrawn from the list of controlled clients (`public/logo.svg`), with the name set in text.
- The list of controlled clients names private persons, so it is linked with its date and not copied.
- The firm states that it gives no consultancy: never call it a consultancy.
- Fees and the validity of certificates are left to a phone call.
- The payment agency for rural development is listed as AFIR, its present name.
- Structure of the code (JSON blocks, plain CSS) taken over from `site/elinstal`. Font: Commissioner.
- The menu becomes a list below 1320 px.

## Open placeholders

- `/certificate`: number and validity of the MADR and RENAR certificates.
- `/documente`: how to submit the applications, and which papers to attach.
- `/contact`: opening hours, registered office, tax code, trade register number.

## Questions for the company

- Which price plan applies now?
- Which is the current list of certified operators?
- Which approval and accreditation certificates apply now, with number and validity?
- How are applications submitted, and with which papers?
- What are the office hours, and is Str. Vasile Stroescu the address for visitors?
- What are the registered office, tax code and trade register number?
- Do you have photos of your own from inspections or of the team?

## For the next site

- Joomla's usual `robots.txt` excludes `/images/`, and often every photo and PDF with it. Check it first: the design then needs a drawing instead of a photo.
- A logo inside a PDF on an allowed path can be read with `pdfimages`.
