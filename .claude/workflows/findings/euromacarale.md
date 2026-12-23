# euromacarale

Redesign proposal for S.C. EUROMACARALE S.R.L.: hire of mobile cranes with operators.
Source: http://euromacarale.ro/, read on 23 December 2026. Romanian only, five pages.

## Original menu and where each item went

The original menu is flat, so this one is too. Same order and labels.

| Original | Here |
| --- | --- |
| Home | `/` (Acasă). The text on quality and staff moved to `/despre-noi`, section "Calitatea" |
| Despre Noi | `/despre-noi` |
| Utilaje | `/utilaje`, one section per crane |
| Auto (photos without text) | `/auto`, the same photos in three groups |
| Contact | `/contact` |
| Phone numbers beside every page | header button, home page section "Sunați pentru o macara", footer |

## To be supplied by the firm

- address and map (also marked in the footer), opening hours, company number (CUI, trade register)
- full list of cranes, hire prices, minimum hire time, transport terms
- list of the "auto" and other construction machines for hire
- place and date of the photos
- founding year, certificates

## Choices

- The firm writes of cranes "up to 100 tonnes" but publishes data for two, of 10 t and 12.5 t. The pages say both and ask visitors to call.
- "Over 20 years of experience" is undated on the official site. It is quoted, not recalculated.
- Photo 3 of the gallery shows another company's name on the crane, so it is left out: 18 of 19 are shown.
- The crane pictures in the original header and beside the welcome text show models that are not in the firm's list. They are not used.
- All photos are changed copies: grey frame cropped, converted to webp. They are about 140 px wide and shown at about that size.
- Captions say only what can be seen.
- The logo is redrawn in one colour from measured points of the published picture (128 px), the two words in Zilla Slab.

## For the next site

- Without a large photo, published technical data can make the first screen. `src/components/Reach.tsx` draws a crane's boom, radii and loads to scale from `content/globals/cranes.json`. The note under it says that it does not replace the load chart.
- Zilla Slab has old-style figures by default. `font-variant-numeric: lining-nums` fixes phone numbers and "12,5 t".
- A logo under about 150 px does not trace well where it has small letters. Measure the large shapes, and take the letters as outlines from a similar font.
- Text in an SVG drawn in metres: set the font size in units, larger under 640 px.
