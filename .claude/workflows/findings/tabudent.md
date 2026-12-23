# tabudent (Tabu Dent, dental laboratory, Constanța)

Source: https://www.tabu-dent.ro/. Romanian only.

## Original menu and where each item went

The menu is flat, so it stays flat, in the same order.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Cazuistica (15 case pages) | `/cazuistica`, all 15 on one page: `#caz-1` to `#caz-15` |
| Diplome si certificari | `/diplome-si-certificari` |
| Cariere | `/cariere` |
| Centru de sintetizare/frezare | `/centru-sinterizare-frezare` |
| Contact | `/contact`; the message form is linked, not copied |
| Price list and order sheet (PDF) | prices as a table on the centre's page; both PDFs linked |

## Questions for the firm

- Prices and delivery times in force, and do the prices include VAT?
- Opening hours?
- How does a model reach the laboratory, and how is the work delivered?
- Year of foundation, size of the team, photograph of the laboratory?
- Open positions?
- May the portraits of case 3 be shown?

## Choices

- Texts are the laboratory's own, with diacritics.
- Prices and delivery times carry their date, May 2018, above the figures, with a request to phone.
- Leading phone: 0766.267.966.
- The home page shows a close-up of case 3; the portraits stay inside the case.
- Certificates carry the date written on them, where they have one.
- "Peste 10 ani" is quoted and not turned into a founding year.
- "Înainte" / "După" only where the file or the picture says so.
- Logo: traced; the small word "DENT" is redrawn.

## For the next site

- `src/components/TeethRow.tsx`: the upper row of the dental chart, with the teeth of a case filled in. Only for cases whose title names the teeth.
- `src/components/CaseList.tsx` and `Lightbox.tsx`: before and after side by side, filter by material, all photos of a case enlarged.
- `src/components/Md.tsx` does not read a link inside bold text: `**[a](b)**` is shown as written. Search the built pages for `](`.
- `Joined.ts` holds the hyphen rules apart from `Md.tsx`, so client components can use them.
- A page changed by a script for a share image is restored by React: open it with `javaScriptEnabled: false`.
- In a gallery with before and after photos, do not label the "next" button "Înainte": it reads as "before". Use "Precedenta" and "Următoarea".
- Small numbers under a drawing collide first in cards between 700 and 1100 px. A container query on the drawing sizes them better than a screen width does.
- A text column with a fixed maximum beside `minmax(0, 1fr)` leaves the photo as a thumbnail near 1000 px: give the photo column its own minimum.
