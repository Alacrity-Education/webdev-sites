# patintermed

Redesign prototype for MaltaFina (Pat Intermed S.R.L.), materials for plastering, finishing and formwork, Baia Mare, Maramureș county.
Source: https://patintermed.ro/ (Romanian, read on 23 December 2026). `www.maltafina.ro` leads to the same site.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` ("Acasă") |
| malta fina (group) | Dropdown "Malta Fina", with the whole range first: `/malta-fina` |
| – Tencuiala mecanizata: Materiale var-ciment, Materiale ipsos | `/malta-fina#tencuiala-mecanizata` |
| – Finisaje: Var-ciment, Ipsos | `/malta-fina#finisaje` |
| – Lavabile: Interior, Exterior, Decorative Exterior, Profesionale Interior | `/malta-fina#lavabile` |
| – Adezivi gresie si faianta: Adezivi | `/malta-fina#adezivi` |
| – Termosistem: Adezivi, Polistiren, Pluta, Vata bazaltica | `/malta-fina#termosistem` |
| – Tencuiala speciala: Restaurări | `/malta-fina#tencuiala-speciala` |
| Edilferro | `/edilferro` |
| Despre noi | `/despre-noi` |
| Contact | `/contact` |
| Home page card "Sisteme cofraje si accesorii", with Bobine and Distantiere | `/sisteme-cofraje-si-accesorii`, now also in the menu |
| Search | Left out: six pages, all in the menu |

## Questions for the company

- Opening hours of the depot and of the office?
- Which products, producers, packaging and data sheets belong to each of the six groups?
- Lengths, thickness and material of the profiles; wire thickness; lengths and pack sizes of the spacers?
- Do you deliver or offer transport, where and at what cost?
- A short presentation of the company: year founded, team, customers?
- Are both e-mail addresses in use?

## Placeholders on the pages

Product list (`/malta-fina`), profile sizes (`/edilferro`), wire and spacer sizes (`/sisteme-cofraje-si-accesorii`), company presentation (`/despre-noi`), opening hours (`/contact`).

## Choices

- The first screen is a drawing: the trowel of the logo at the end of a coat of the logo's green. The product photos are used at the size at which they stay sharp.
- The logo is traced from the largest published copy (`potrace`), in the green the company uses in its header.
- Photo captions describe only what the photo shows.
- Every group on `/malta-fina` has an e-mail link with the subject and the questions already written.
- The menu bar starts at 1140 px: six short items and the phone button fit.

## Notes for the next site

- Structure taken from `site/bricodomo` (reader, `SiteMenu`, gallery), with its own blocks and stylesheet.
- Before tracing a small logo, enlarge it eight times with a slight blur and then threshold it; without the blur the outline keeps the steps of the pixels.
- A drawing beside text needs a check at every width between two breakpoints: its tip touched the text at 1024 and 1240 px only. Look at the space under it too: between 768 and 1239 px the next heading now stands beside the handle.
