# teleglob

Source: https://teleglob.ro/ (Hungarian only; read in December 2026).

## Menu

The original menu is flat, so this one is too. Same labels and order.

| Original | Here |
| --- | --- |
| Kezdőlap | `/` |
| Munkáink | `/munkaink`: the three activities, place for completed works |
| Elérhetőségeink | `/elerhetosegeink` |
| Partnerek | `/munkaink#partnerek` |

## Questions for the firm (places still to be filled)

- Which completed works and photos may be shown (`/munkaink`)?
- Which partners should be listed (`/munkaink#partnerek`)?
- CUI, trade register number and authorisations in force (`/elerhetosegeink`)?
- Which opening hours apply now, and which of the two addresses receives customers?
- Which area is served?

## Choices

- Three pages, because the published facts fill no more. The activities are given in the firm's words only.
- Both addresses are shown: the company's and the "Munkapont". Map links are address searches and are labelled so.
- The opening hours always stand with the request to phone first.
- Colours and the one large round corner come from the firm's website. The name is set in bold serif outlines.

## For the next site

- No photo is needed for a first screen: `src/components/House.tsx` draws a house cut open, with one red wire to the board, lamps, socket and alarm. Pointing at an activity colours its part (`:has()` in `globals.css`, no script). The same parts are reused enlarged on `/munkaink`.
- The logo is cut before "SRL" on phones with `preserveAspectRatio="xMinYMid slice"`, so one file serves both widths.
- A long word in the `h1` ("Székelyudvarhelyen") can run under the picture beside it without widening the page. Measure the text's own box between 960 and 1300 px.
