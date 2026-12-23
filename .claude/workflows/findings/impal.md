# impal

S.C. IMPAL S.R.L., distributor of drinks and coffee, Baia Mare. Official site: https://impal.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Companie (home page) | `/` |
| Misiune | `/misiune` |
| Cariere | `/cariere` |
| Contact | `/contact` |
| Link above the menu, home page only: "Comunicat de presa PNRR" (PDF) | Section at the end of `/`, and the footer of every page; the PDF is linked on impal.ro |

The original has no groups, so the menu is flat.

## Sources

- Name, address, phone/fax, e-mail: the contact box on all four pages.
- 1991, distribution, brands, partners: the home page. Mission, vision, departments: their own pages.
- Tax number, trade register number, registered office, project figures: the PNRR press release of 17.06.2025.
- "Logistică de gentleman" is the slogan in the header picture.

## Choices

- Brand groups (spirits and aperitifs, beer, energy drink, coffee) and "Crame" / "Alte companii" are ours; the original has two plain lists. Its brand list ends in "etc.", so the page asks visitors to phone.
- Brand spellings follow the brands: Ballantine's, Jägermeister, Baileys, Doncafé. Partner names stay as published, with diacritics added.
- "Sales" is translated as "Vânzări".
- The staff number (24) is left out: undated. "Companie tânără" is left out too; the founding year says it.
- The administrator's personal contact details in the press release are not repeated; only the general phone and e-mail are used.
- No photo: the header picture of the original includes a bottle with another maker's label, so it is not reused. The first screen is a drawing of a van in evening dress, after the slogan; its collar repeats the logo's arrow.
- Logo traced from the published picture. The header uses a version with the name beside the arrow, the footer the original arrangement.
- The map comes from OpenStreetMap and marks the street, not the building: no confirmed point exists.
- Requests and applications are `mailto:` links with a prepared text.

## Open placeholders

Opening hours, delivery area, minimum order, current vacancies, information for candidates on personal data. Also needed from the firm: current brand and partner lists, staff number, real photos, whether the PNRR project was completed.

## For the next site

- `src/components/StreetMap.tsx` is a light street map. The Overpass server answers 406 to curl's default identification and 504 when busy; `-A curl` and a retry after 20 seconds worked.
- Archivo has ș and ț, and suits logos in heavy Helvetica-like letters. It needs a little `word-spacing` in tight headings.
