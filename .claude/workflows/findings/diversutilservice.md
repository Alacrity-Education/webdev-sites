# diversutilservice (Divers Util Service S.R.L., Pitești)

Source: http://www.diversutilservice.ro/, read on 23 December 2026. No robots.txt (404), no terms that limit reuse. Romanian and English.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Produse | dropdown; "Toate produsele" `/produse` |
| CUREA, LOCTITE, SIMERING, RULMENT | `/produse/curele`, `/produse/loctite`, `/produse/simeringuri`, `/produse/rulmenti`, in the same order |
| LANT | `/produse#lanturi`, with a request to phone |
| Contact | `/contact`; the form is linked, not copied |
| Search box | first screen of the home page, `/produse` and the two long category pages |
| Cont client: Login, Inregistrare, Recuperare parola; cart | dropdown "Cont client", external links; `/cum-comandati` explains the ways to order |
| Brand list (24) | `/produse/marci` and the home page; each brand opens `/produse?marca=<brand>` |
| Distributor lines in the footer | `/produse/marci` |
| ANPC | footer |
| Romana / English | link in the menu, to the same page in the other language |

## Choices

- Skeleton from `site/agrimex`, own blocks and colours: the red and black of the banner slogan, the greys of the logo.
- The ring of eight rollers in the logo is redrawn as SVG: a camera was fitted to the eight tops and bases of the small logo,
  so the large drawing has the same view.
- Product list: codes and brands as published, with the reading date in the heading and a request to phone. Quantities and prices are left out.
  Families follow the word in each product's description (CUREA, RULMENT, SIMERING). Identical entries (same code and brand) are shown once: 814 entries.
  Spelling of codes is evened out ("17*1500 LI" is "17x1500 Li"); a script checked that no digit changed.
- Picked parts make a request that opens in the visitor's own e-mail program. Nothing is sent to a server.
- The English pages follow the Romanian ones.

## Placeholders

- Opening hours.
- Delivery and payment terms.

## For the next site

- Search in part codes: compare without spaces, dashes and case, and treat `*`, `×` and `x` between digits as one sign.
- `/produse?marca=...` works in a static export with `useSearchParams` inside `Suspense`; load the list with `import()` of the JSON file.
- One root layout per language with `[[...slug]]` under `(en)/en` needs `global-not-found.tsx` for the 404 page.
- Two short menus, a language link and a phone button fit from 1280 px. Below 480 px the three-word name stands on three lines.

## Questions for the company

- What are the opening hours?
- Which mobile number and which e-mail address should customers use?
- What are the delivery and payment terms?
- Which brand are the bearings of the 6000 and 6200 series with the suffixes ZZE, 2NSE and 2NKE?
- Which chains and which Nachi products do you supply?
- Are the distributor lines (Simrit, Freudenberg, THK, Rulmeca) and the delivery areas current?
- How many people work in the company today?
- Are there photos of the premises, the stock and the team?
