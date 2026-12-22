# cabanarepas

Source: http://schi-sovata.ro/ (Romanian only), read on 22 December 2026. No robots.txt rules, no terms page.

## Original menu and where each item went

Seven items, no groups, so the menu here is flat too. Same order, with diacritics.

| Original | Here |
| --- | --- |
| Home | `/` (the same three cards: Cazare, Galerie foto, Pârtie de schi) |
| Despre noi | `/despre-noi` |
| Localizare | `/localizare` |
| Facilitati | `/facilitati` |
| Galerie foto | `/galerie-foto`, in four groups |
| Contact | `/contact`; the booking form is linked, not copied |
| Partie de schi | `/partie-de-schi` |
| WebCam (header link to another site) | left out, as the brief asks |

## Open placeholders

Postal address; route by car, road in winter, parking; room rates with their year; arrival and departure hours;
lift hours and fares with their year; slope difficulty; equipment rental; payment; phone hours; name of the
company that runs the lodge; whether guests can use the sauna shown in the gallery.

The names Cerepes, Sabas and Tekeres are written as in the source: their Romanian spelling with diacritics is not confirmed.

## Useful for the next site

- `src/blocks/site/Slope.tsx` draws a ski slope from published figures. The lift line has the real incline.
- The map comes from OpenStreetMap data (Overpass, one query with a generic client name). The lodge is drawn there at the point the source gives.
- Labels over an SVG are HTML, so they stay readable on phones. `contrast.mjs` then compares white labels with the page background and reports them wrongly.
- Barlow has no good glyphs for ′ and ″: write coordinates as decimals.
- The wordmark was traced with `potrace` from the alpha channel, enlarged 12 times.
- Labels over a small map cover its lines on phones: move them there and look at 320 px.
