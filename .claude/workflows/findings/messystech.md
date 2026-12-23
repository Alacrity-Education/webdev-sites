# messystech

Source: https://messystech.ro/ (read on 22 December 2026). Small static site in Romanian: 5 menu items and a
left column with 12 product categories.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| PRIMA PAGINA | Acasă `/` |
| PRODUSE | Produse (dropdown), "Toate produsele" `/produse` |
| Aparate de masurare a presiunii | `/produse/presiune` |
| Circuite electronice | `/produse/circuite-electronice` |
| Nivele | `/produse/nivele` |
| Regulatoare, contactoare, tehnica de sistem | `/produse/regulatoare` |
| Role diagrame si penite inscriptoare | `/produse/role-diagrame` |
| Senzori de temperatura de platina | `/produse/senzori-platina` |
| Sisteme de calibrare si testare | `/produse/calibrare` |
| Sonde de temperatura si umiditate | `/produse/sonde-temperatura` |
| Tehnica de analiza | `/produse/tehnica-de-analiza` |
| Termostate si termometre cu ac indicator | `/produse/termostate-termometre` |
| Transmitatoare si traductoare (PDF) | `/produse/transmitatoare`: the firm's own transducer data and a link to the PDF |
| Valve industriale | `/produse/valve-industriale` |
| SERVICII | `/servicii` |
| DESPRE NOI | `/despre-noi` |
| CONTACT (with offer form) | `/contact`; the form is linked, not copied |

The numbered list at the top of each category page is kept, in the same order, beside the products.

## Content choices

- Product names are translated; the maker's sheet numbers are kept (a second number of the same product is in `also`, and the search finds it), and the English text stays in a fold under each product (`lang="en"`).
- "Manometre din inox" repeated three sheets of the first section. The two stainless entries of the first section stand there instead.
- Headings without any text are kept as "În ofertă, fără descriere publicată". No empty pages.
- Main phone numbers are those of the contact page. The two in the page header are shown on `/contact` as to be confirmed.
- Pictures are linked at their own size (150 or 200 px). Pictures that show something else than their category are left out.

## Placeholders

- Description of each service, warranty terms.
- Opening hours.
- Current quality certificate (number, issuer, validity) and current approvals of the catalogue products.
- Which phone numbers are in use: the site shows the two of the contact page only.

## For the next site

- Compare the catalogue with the original by script: every sheet number and every figure of a translated line must be in the original text.
- Catalogue as data: `content/catalog/*.json`, one file per category, one template `src/app/produse/[category]/page.tsx`.
- `src/app/cautare.json/route.ts` with `dynamic = 'force-static'` gives a search file in a static export; the page stays small.
- An offer list without a server: picked products are kept in the browser and open as an e-mail (`src/components/request.ts`).
- Text saved as ISO-8859-1 can hide Windows-1252 dashes and ellipses: "4 20 mA" was "4…20 mA". Decode as cp1252.
- A gauge fits a first screen well: its scale is open at the bottom, so the edge of the area can cut it there.
