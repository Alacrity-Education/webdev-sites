# tabudent (Tabu Dent, dental laboratory, Constanța)

Source: https://www.tabu-dent.ro/, read on 23 December 2026. Romanian only.

## Original menu and where each item went

The menu is flat, so it stays flat, in the same order.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Cazuistica (15 case pages) | `/cazuistica`, all 15 on one page: `#caz-1` to `#caz-15` |
| Diplome si certificari | `/diplome-si-certificari` |
| Cariere | `/cariere` |
| Centru de sintetizare/frezare | `/centru-sinterizare-frezare`; the label uses "sinterizare", as the official page title does |
| Contact | `/contact`; the message form is linked, not copied |
| Price list and order sheet (PDF) | prices as a table on the centre's page; both PDFs linked |

## Content decisions

- Texts are the laboratory's own, with diacritics added.
- Prices and delivery times come from the price list of 6 May 2018 (file date). Every place that shows them says so and asks to phone first.
- Leading phone: 0766.267.966. The number 0760.351.237 stands only in the header of the 2018 price list: named in the source line, not offered as contact.
- Certificates carry the date written on them; two have no year.
- "Peste 10 ani" is undated in the source: quoted, with a note, never turned into a founding year.
- Photo 1 of case 4 is the same as its last photo, so it is left out.
- "Înainte" / "După" only where the file or the picture itself says so.
- Logo: traced from the published 160 px file; the small word "DENT" is redrawn.

## Placeholders

- Opening hours.
- How a model reaches the laboratory and how the work is delivered (courier, pick-up, area).
- Year of foundation, size of the team, photo of the laboratory.
- Open positions.

## For the next site

- `src/components/TeethRow.tsx`: the upper row of the dental chart, with the teeth of a case filled in. Only for cases whose title names the teeth.
- `src/components/CaseList.tsx` and `Lightbox.tsx`: before and after side by side, filter by material, all photos of a case enlarged.
- `src/components/Md.tsx` does not read a link inside bold text: `**[a](b)**` is shown as written. Search the built pages for `](`.
- `Joined.ts` holds the hyphen rules apart from `Md.tsx`, so client components can use them.
- A page changed by a script for a share image is restored by React: open it with `javaScriptEnabled: false`.
- In a gallery with before and after photos, do not label the "next" button "Înainte": it reads as "before". Use "Precedenta" and "Următoarea".
- Small numbers under a drawing collide first in cards between 700 and 1100 px. A container query on the drawing sizes them better than a screen width does.
- A text column with a fixed maximum beside `minmax(0, 1fr)` leaves the photo as a thumbnail near 1000 px: give the photo column its own minimum.
