# romvalves

Source: https://www.romvalves.ro/. Romanian only.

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

- The tables are real tables. Sizes and pressures stand once, in
  `content/globals/ranges.json`; the size tables and the finder on the home page both read it.
- The size table of the ball valves shows the rows under API 6D as classes (150 to 1500, the classes of that standard) and the
  rows under API 6A as plain numbers.
- ISO 9001, ISO 14001 and PED stand without edition or directive number: "Cereți certificatele în vigoare".
- "Over 25 years of experience" belongs to the team.
- The gallery keeps the photos that show the firm's own products and equipment. The company names two makers itself: AUMA and Biffi.
- Photos are linked. Every gallery photo opens the full picture.

- The card for the small ball valves (DN 10 to DN 40) shows the crate with small valves.

## Questions for the company

- Opening hours?
- Current certificates: number, issuer, validity?
- Working range of the breathing valves, with its unit?
- Which standard do the non-destructive tests follow?
- Full list of forged high-alloy steels?

## For the next site

- WordPress keeps `-300x200` copies of every upload and, since the end of 2015, `-768x...` ones. Request each once before use.
- A `colSpan` over hidden columns still counts in a `table-layout: fixed` table; use `auto` on phones.
- When every row of a size table is an unbroken range, store only its maximum: the bar, the text and the finder follow from it.
- A wordmark with even strokes is quicker to redraw as strokes with round ends than to trace, and stays sharp.
