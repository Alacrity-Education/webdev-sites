# sunterminal (Sun Terminal SRL, București; solar park at Crevedia, Dâmbovița)

Built on 23 December 2026 for https://sunterminal.ro/ (Romanian only).

## Original menu and where each item went

The original menu is flat, so this one is flat too, with the same order and labels.

| Original item | Here |
| --- | --- |
| Despre noi (home page) | `/` |
| Energie verde | `/energie-verde` |
| Panouri solare | `/panouri-solare` |
| Licenta (picture of the licence) | `/licenta`: the same picture, with its data as text |
| Making of (42 photos) | `/making-of`: 25 photos in seven stages, and a link to the full gallery |
| Contact | `/contact`, the highlighted button |

## Questions for the company

- Annual production: which year does the 2.700 MWh figure refer to, and what is the current one?
- Which phone number and e-mail addresses apply now?
- Office hours and contact person?
- Is there a current version of the licence and its conditions?
- Are there newer photos of the park and a larger logo file?

## Choices

- Park data, technical data and the support scheme are dated 2012 in the text. Visitors are asked to phone for current values.
- The green energy page keeps the principle of the 2012 scheme (quotas, two markets) and gives no number of certificates.
- Months in "Making of" come from the date stored in each photo. Captions describe only what the photo shows.
- The company seat (Str. Rabat) and the park (Crevedia) are kept apart everywhere. The park link opens the published coordinates.
- Changed copies in `public/images/`: three large photos, in three widths each. `public/og.jpg` is made from one of them. All other photos are linked.
- Logo: the four crescents are redrawn from the company's logo (`src/components/Arcs.tsx`); the name is set in white on deep green so that it can be read at small sizes.

## For the next site

- `chain` and `markets` in `src/components/Blocks.tsx` draw a process with plain CSS: a line through stages, and one source with two results. They turn vertical on phones.
- Camera files often hold the date of the photo: `identify -format '%[EXIF:DateTimeOriginal]' file.jpg`. This turns an unordered gallery into a timeline.
- Overpass answered 406 to the default `curl`, so the location is a map link and not a drawn map.
