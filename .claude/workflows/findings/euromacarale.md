# euromacarale

Redesign of S.C. EUROMACARALE S.R.L.: hire of mobile cranes with operators.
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

## Questions for the firm

- Address and map (also marked in the footer), opening hours, company number (CUI, trade register)?
- Full list of cranes, hire prices, minimum hire time, transport terms?
- List of the "auto" and other construction machines for hire?
- Place and date of the photos?
- Founding year, certificates?
- Which cranes up to 100 tonnes are available? The pages give the data of the 10 t and 12.5 t cranes and ask visitors to call.

## Choices

- "Over 20 years of experience" is quoted, not recalculated.
- 18 of the 19 gallery photos are shown.
- The crane pictures in the original header and beside the welcome text are not used.
- All photos are changed copies: grey frame cropped, converted to webp. They are about 140 px wide and shown at about that size.
- Captions say only what can be seen.
- The logo is redrawn in one colour from measured points of the published picture (128 px), the two words in Zilla Slab.

## For the next site

- Without a large photo, published technical data can make the first screen. `src/components/Reach.tsx` draws a crane's boom, radii and loads to scale from `content/globals/cranes.json`. The note under it says that it does not replace the load chart.
- Zilla Slab has old-style figures by default. `font-variant-numeric: lining-nums` fixes phone numbers and "12,5 t".
- A logo under about 150 px does not trace well where it has small letters. Measure the large shapes, and take the letters as outlines from a similar font.
- Text in an SVG drawn in metres: set the font size in units, larger under 640 px.

## Source notes taken off the pages

- Automacara HIDROM 12T: schemă orientativă, desenată după datele publicate de firmă, cu brațul și razele la scară; nu ține loc de diagrama de sarcini.
- Datele tehnice sunt cele ale [două automacarale](/utilaje), de 10 t și de 12,5 t. Pentru sarcini mai mari, întrebați la telefon ce este disponibil.
- Textele și datele de contact sunt cele de pe site-ul oficial, citit la 23 decembrie 2026; sunați pentru confirmare.
- Fotografiile sunt preluate de pe site-ul oficial; descrierile spun numai ce se vede.
