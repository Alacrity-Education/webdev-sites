# colcear

Redesign prototype for SC Colcear Servcom SRL (forestry, quarry, concrete, roads, transport and equipment rental, guesthouse), Zăvoi, Caraș-Severin. Source: https://colcear.ro/ (Romanian and English, eight pages each).

## Original menu and where each item went

The original menu is flat, so this one is too, in the same order. Contact is the highlighted button.

| Original | Here | English |
| --- | --- | --- |
| Despre noi (also the home page) | `/despre-noi`, with a short version on `/` | `/en/about-us` |
| Exploatare forestieră și prelucrarea lemnului | `/exploatare-forestiera` | `/en/forestry` |
| Agregate carieră | `/agregate` | `/en/aggregates` |
| Betoane | `/betoane` | `/en/concrete` |
| Construcții drumuri și poduri | `/drumuri-poduri` | `/en/roads-bridges` |
| Transport auto și închiriere utilaje | `/transport-utilaje` | `/en/transport-rental` |
| Turism | `/turism` | `/en/tourism` |
| Contact | `/contact` | `/en/contact` |
| Map of Poiana Mărului (home page) | map link on `/despre-noi` and `/turism` | `/en/about-us`, `/en/tourism` |
| Română / English | link in the menu, to the same page in the other language | |

## Open placeholders

- Working hours (`/contact`).
- Equipment sales: current range and contact (`/transport-utilaje`).
- Guesthouse: rooms, facilities, rates, booking contact (`/turism`).

## Questions for the firm

- Which phone number should customers of each activity call first? The site names none; the first mobile number is used on the buttons.
- Which unit applies to the aggregate sorts? Are declarations of performance available?
- When was each road and bridge on the list finished, and are there photos of them?
- Are the place names Vâlsanu and Sălătruc written correctly with these letters?
- Which building is in the photo on "Despre noi"?
- Are larger photo files available, and photos of the machines for rent?

## Notes

- First screen: a drawing, not a photo, because every photo is 401 px wide or less. Photos stand beside the text at their own size.
- `src/components/Scenes.tsx`: six SVG tiles that meet edge to edge, so the landscape works in rows of six, three or two. Each tile is a link. Layers must overrun the edge by different amounts (0.5, 1.5 and 3 units), or a pale hairline shows between tiles.
- A `stroke-width` in the CSS beats the attribute of the same name on an SVG element.
- `src/blocks/Sorts.tsx` draws the stones of each aggregate sort to one scale, after the upper figure. Unsorted stone has no figure, so it gets a mixed group and the caption says it is an example.
- The mark of the logo is redrawn as SVG; the name is set in Urbanist.
- Code started from the bilingual `generalindustry` branch (one root layout per language, `global-not-found.tsx`). `src/utilities/languages.ts` pairs the pages for the switch and the `hreflang` links.
