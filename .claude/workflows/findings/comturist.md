# comturist (COMTURIST S.A., București)

Built on 23 December 2026 for https://comturist.ro/ (Romanian only).

## Original menu and where each item went

The original home page is one column of company data followed by three groups of links.

| Original group | Original item | Here |
| --- | --- | --- |
| (top of the page) | Denumire, adresă, CUI, cont, contact | `/contact`, the highlighted button |
| | Închiriere spații (two contact persons) | `/contact`; the header number and closing strip of the two pages with spaces |
| Informații investitori | Adunări generale | `/investitori#adunari-generale`: three recent documents, then the full folder |
| | Informații financiare | `/investitori#informatii-financiare`, the same way |
| | Guvernanță corporativă | `/investitori#guvernanta-corporativa`, the same way |
| Spații de închiriat | Spații de depozitare Chitila | `/depozite`. Named after the address, Șoseaua Chitilei nr. 228C, București |
| | Spațiu comercial Calea Moșilor | `/calea-mosilor` |
| Agenția de Turism Comturist | Date de identificare, certificat, licență, poliță | `/agentia-de-turism` |
| | Brevet de turism | `/agentia-de-turism`: ask by phone |

## Sources

- Home page and agency page: contact, company data, tourism licence no. 1617 (18 October 2021), registration certificate.
- `spatii/spatii_de_depozitare_Chitila.pdf` (2011) and `spatii/descriere_Mosilor.pdf` (2013): addresses, prices, fittings, plan, all photos.
- Administrators' report for 2025: land area, year of the Chitilei building, shares, main shareholder, year the company was founded. Report for the first half of 2026: address of the office.

## Questions for the company

- Which surfaces are free now, in Șoseaua Chitilei and in Calea Moșilor, and from when?
- What is the rent today, per month, and is VAT added?
- Warehouses: clear height, utilities, access hours, parking for lorries?
- On which floor and in which room should visitors ask for you?
- When is the office open?
- Which of the two contact persons answers for which space?
- Travel agency: which services and offers, who answers, and which insurance policy is in force?
- Which photos of the warehouses and the shop should be used?

## Choices

- Prices stand only on the inner pages, with their year in the heading. The sizes on the home page carry the year of the offer. The home page asks visitors to phone.
- Photos exist only inside two PDF files, so they are committed as cropped and resized copies. The crops leave out date stamps, car plates and the brands of other companies. The two views inside the warehouse are slightly brightened.
- `public/images/20-plan-calea-mosilor.svg` is the published floor plan, redrawn. `public/logo.svg` is traced from the company's logo.
- Blue comes from the logo. The yellow strip on the home page comes from the travel agency's own banner and is used only for the agency. The band of parallel lines comes from the knot in the logo.

## For the next site

- `src/components/Ribbon.tsx` draws parallel lines round a bend with equal gaps: each radius is smaller by the line spacing.
- `pdfimages -all file.pdf out` gets full-size photos out of a brochure.
- In a photo grid, let the wide first photo fill its row with `position: absolute`; `height: 100%` alone leaves the row uneven.
