# romvalves

Source: https://www.romvalves.ro/ (read on 23 December 2026). WordPress site in Romanian: 12 pages, one article for each
product category, no news and no documents. No `robots.txt`, no terms page, no copyright notice.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Produse (opens one category, with all eight in a side list) | Produse (dropdown), "Toate produsele" `/produse` |
| Actionari pentru robineti | `/produse/actionari-pentru-robineti` |
| Echipamente pentru intretinerea si controlul conductelor | `/produse/echipamente-pentru-conducte` |
| Robineti clapa fluture | `/produse/robineti-clapa-fluture` |
| Robineti cu sertar – ventil – clapa | `/produse/robineti-cu-sertar-ventil-clapa` |
| Robineti cu sfera | `/produse/robineti-cu-sfera` |
| Robineti de inchidere cu sfera | `/produse/robineti-de-inchidere-cu-sfera` |
| Robineti pentru instrumentatie, manifolduri, robineti cu ac | `/produse/robineti-pentru-instrumentatie` |
| Robineti si echipamente de siguranta | `/produse/robineti-si-echipamente-de-siguranta` |
| Galerie | `/galerie`, same groups in the same order |
| Contact | `/contact`; the form is linked, not copied |

The side list of categories is kept on every product page, in the same order.

## Content choices

- The tables are pictures on the original. Here they are real tables. Sizes and pressures stand once, in
  `content/globals/ranges.json`; the size tables and the finder on the home page both read it.
- The size table of the ball valves heads all pressures "PN". The rows under API 6D are shown as classes (150 to 1500, the
  classes of that standard) and the rows under API 6A as plain numbers, without a unit.
- The breathing valves have a range without a unit (0,0025-3,5 and -0,0025--0,8). It is shown with a request to ask for the unit.
- The non-destructive tests are mentioned without the standard number, printed as "SR EN1256-1": to be confirmed by the company.
- ISO 9001:2008, ISO 14001:2004 and PED 97/23/CE are the editions the company names. The page asks visitors to request the
  certificates in force. The quality mark in the original footer has no number or date and is left out.
- "Over 25 years of experience" belongs to the team and has no date; no founding year is derived from it.
- "RVV", a mark cast on some valves, is not explained on the original and is not mentioned.
- Gallery photos that mainly show another maker's name are left out (`2013_01_10_Romvalves_0019`, `0026`;
  `2015_07_16_Romvalves_0001`, `0014`, `0016`, `0017`, `0020`). The company names two makers itself: AUMA and Biffi.
- Photos are linked. The photographer's mark stays in the full picture, which every gallery photo opens.

- The card for the small ball valves (DN 10 to DN 40) shows the crate with small valves: the yellow valve of the gallery is much larger.
- One gallery photo (`IMG_1293`, the only one under "Facilitati") shows the maker's name on the test bench. The company shows it as its own equipment.

## Placeholders

- Opening hours.
- Current certificates: number, issuer, validity.

## For the next site

- WordPress keeps `-300x200` copies of every upload and, since the end of 2015, `-768x...` ones. Request each once before use.
- A `colSpan` over hidden columns still counts in a `table-layout: fixed` table; use `auto` on phones.
- When every row of a size table is an unbroken range, store only its maximum: the bar, the text and the finder follow from it.
- A wordmark with even strokes is quicker to redraw as strokes with round ends than to trace, and stays sharp.
