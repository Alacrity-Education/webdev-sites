# bjgiurgiu: Biblioteca Județeană „I.A. Bassarabescu” Giurgiu

Official site: https://www.bjgiurgiu.ro. Checked on 22 December 2026. `robots.txt` refuses only `/wp-admin/`. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagină | logo, `/`; its registration and reservation text is on `/inscriere` |
| **Prezentare** | |
| Istoric | `/istoric` |
| Sala de lectură | `/sala-de-lectura` |
| Secția împrumut adulți | `/sectia-imprumut-adulti` |
| Secția împrumut pentru copii | `/sectia-imprumut-pentru-copii` |
| Filiala | `/filiala` |
| Biblioteca Județeană Giurgiu în presă | `/in-presa` (selection, link to the full official list) |
| I.A. Bassarabescu | `/i-a-bassarabescu` |
| Pagina cititorului: Sugestii și opinii; Propunere de achiziție | `/pagina-cititorului#sugestii`, `#achizitii`; the forms are models, the buttons lead to the official ones |
| ANBPR – Filiala Giurgiu | `/anbpr-filiala-giurgiu`; its list of libraries is `/biblioteci-din-judet` |
| **Biblioteca digitală** | |
| Revista Bibliotecarii, Revista Smart, Jurnal de literatură | one page each |
| Colecția Biblioteca Giurgiuveană | `/colectia-biblioteca-giurgiuveana` |
| Diverse cărți și reviste | `/diverse-carti` |
| Chestionare (2) | external, official forms |
| Buletinul publicațiilor seriale, Abonamente periodice | `/publicatii-seriale`, `#abonamente` |
| Calendarul evenimentelor | `/calendarul-evenimentelor` |
| **Informații de interes public** | |
| Politica de confidențialitate, Declarații de avere, Programul Școala din viitor | external |
| Acte de interes public, Programul anual privind achizițiile, Lista donatorilor | `/acte-de-interes-public`, `#achizitii`, `#donatori` |
| Servicii oferite | `/servicii-oferite` |
| Buletin informativ | `/buletin-informativ` |
| Cărți audio Daisy și convenția OSIM | `/carti-audio-daisy` |
| In memoriam | `/in-memoriam` |
| **Blog** | external |
| **Contact** | `/contact`, with the useful links of the sidebar |
| Catalog online, Creează cont (sidebar) | the highlighted button, the search box on the front page, `/inscriere` |

Added by us: `/inscriere`, from the front page and the users' regulation (PDF, February 2025).

## Open placeholders

- Hours on public holidays, step-free access and parking.
- Calendar for 2027; list of subscriptions for 2025 and 2026.
- Hours of ten commune libraries and a phone for eleven libraries in the county. Where the library's page gives only a mobile number, the table points to that page and does not repeat it.
- Full text of „Jurnal de literatură”.

## Which source was used

- Hours 8:00–17:00 from the contact page (updated in November 2026); the February 2025 regulation says 8:00–18:00.
- Four sections at three addresses: both loan sections are at Str. Ștefan cel Mare nr. 14. Write „patru secții”, not „patru locuri”.
- „Biblioteca vine la tine!” is offered in periods of extreme weather (2026 calendar), so say that wherever it is mentioned.
- Loans: 3 volumes in the pages of the sections, 4 documents in total in the regulation. Both are shown.
- Number of catalogue records: two different figures are published, so none is shown.
- Author houses: four, from the 2026 calendar.
- „Ziua Autorilor Europeni”: 25 or 26 March 2026 depending on the source, so it is not in the table.

## For the next site

- The components come from the `bjdb` site (same kind of organisation) and live in `src/bjg/`. Content is plain JSON: `sections` (hours and phones, shown in five places), `pages`, `globals`.
- The catalogue is TINREAD: `/opac/search?q=…` takes a plain GET, so a search box on the front page works without a server.
- `CatalogSearch.tsx` opens the search address as a plain link and falls back to a form without JavaScript.
- Wraparound book covers (back, spine, front) crop well to the front with `object-position: 74% 50%`; without flaps, 96%.
- A shape from the logo works as a CSS mask (`public/b.svg`) on the main photo.
- A one-column CSS grid with a long heading needs `minmax(0, 1fr)`: at 320 px the front page was 34 px too wide without it.
- Open-now was tested with a fixed clock on 22, 24 and 25 December and 8 January.
- Time ranges such as 8:00–14:00 break after the dash on phones. `Rich` in `src/bjg/ui.tsx` adds a word joiner after the dash.

## Fixes after the independent check, 22 December 2026

- Hours 8:00–17:00 come from the contact page (last changed on 27 November 2026, from the WordPress API); the users' regulation of February 2025 says 8:00–18:00. `OpenNow` in `src/bjg/live.tsx` prints both under the hours, so the home page and all four sections show it; `/contact` has it in its first paragraph.
