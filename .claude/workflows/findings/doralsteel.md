# doralsteel

Doral Steel SRL, Bistrița: oversize and heavy road transport, escort, permits.
Source: the company's website, read on 23 December 2026. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Servicii (group) | `/servicii`, first in the dropdown as "Toate serviciile" |
| Transport intern | `/servicii#transport-intern` |
| Transport international | `/servicii#transport-international` |
| Transport agabaritic | `/servicii#transport-agabaritic` |
| Insotire transporturi agabaritice | `/servicii#insotire` |
| Autorizatii transporturi | `/servicii#autorizatii` |
| Echipa | `/echipa` |
| Flota | `/flota` |
| Rute | `/rute` |
| Contact | `/contact` |
| Comanda, and the header button "Cerere de ofertă" | `/comanda`, the highlighted button: phone, or an e-mail with the lines to fill in |
| Comunicate de presa | `/comunicate-de-presa` |

Order and labels are kept, with diacritics. The footer repeats both groups.

## Sources and choices

- Texts of `/servicii` and `/rute` are the company's own, with diacritics added. The lines on heavy equipment come from the titles of the home page slider.
- Address: from the press release of 31 December 2023. Hours are shown with a request to phone.
- The list of what to write in a request (`REQUEST` in `content/company.ts`) is our proposal, not a company rule.
- The press release is copied word for word, spelling included, with the table of contracts and the three logos from its PDF. The contact person's own phone and e-mail at its end are left out: the site shows the general contacts only. The PDF is not linked, because the page holds the rest of its text.
- The roles in the team are translated from English.
- Photos are linked from the company's website, with the 768 px copies in `srcset`. Used: the crate, the mobile crane, the excavator.
- The logo was traced from the published 1600 px file, one layer for each colour. Orange is used only for flat areas, with dark text on it.
- The motif is the orange board with a dark frame that oversize loads carry: across the first screen, and around the title of each page.

## Placeholders on the pages

- `/servicii#insotire`: what escort includes and in which countries.
- `/servicii#autorizatii`: for which loads and countries, which data are needed, how long it takes.
- `/flota`: list of trucks and trailers with dimensions and maximum load.

## Questions for the company

- What does each service include?
- Which trucks and trailers are in use, with what dimensions and load limits?
- On which days does the 7.00–19.00 schedule apply?
- Is Str. Garoafei nr. 7, scara A, ap. 6 the address customers should use? Is there a yard elsewhere?
- Is there a separate number for offers?
- Which loads and places may the photo captions name? Are there newer, larger photos of the fleet with the company's name on it?
- Is the list of requested details complete?

## For the next site

- A logo with flat colours: enlarge it four times, split the pixels by colour and region, trace each layer with `potrace -u 1`, and stack the layers in one SVG.
- A photo with the whole vehicle in it leaves no room for a title. A flat board under the photo keeps both readable; give the photo `max-height: calc(100svh - bar - board)` so the title stays on the first screen.
- Read the lettering on every vehicle enlarged before linking a photo of a haulier.
