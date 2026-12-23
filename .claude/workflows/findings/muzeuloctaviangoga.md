# muzeuloctaviangoga: findings

Site: https://muzeuloctaviangoga.webdev.alacrity.ro, branch `site/muzeuloctaviangoga`. Source: http://www.muzeuloctaviangoga.ro, read on 22 December 2026. 26 pages and 7 event or exhibition pages, in Romanian, like the original.

The museum has been closed to the public since 1 September 2025 for rehabilitation. A strip under the header says so on every page. There is no "open now": hours and prices are shown as valid before the closure.

## Original menu, and where each item went

| Original item | Here |
| --- | --- |
| Home | Logo, and "Acasă" in the footer |
| Patrimoniu | Dropdown; the group's own page is "Tot patrimoniul", `/patrimoniu` |
| Patrimoniu > Domeniul Octavian Goga | `/patrimoniu/domeniul-octavian-goga`, with 7 building pages; the annexes and the summer theatre are sections of it |
| Patrimoniu > Locatarii de la Ciucea | `/patrimoniu/locatarii-de-la-ciucea`, with 6 pages about people; "Maghiar și Român" links to the official page |
| Patrimoniu > Patrimoniu Mobil > Colectii, Tezaur | Heading "Patrimoniu mobil" in the same dropdown, with `/patrimoniu/patrimoniu-mobil/colectii` and `/tezaur` |
| Evenimente | `/evenimente` |
| Media > Video, Presa | Same dropdown, `/media/video` and `/media/presa` |
| Expozitii | `/expozitii` |
| Guestbook | Under Contact, link to the official page |
| Contact | `/contact`, now a dropdown with Guestbook |
| "Informatii" block shown on every page | New dropdown "Informații": `/informatii-de-interes-public`, and links to reports, asset declarations and job competitions |
| Hours in the top bar, prices in a document | `/vizitare`, the highlighted button |

## Sources used

- Founding: 1966, for both the donation and the museum (organisation regulations approved by decision 123/2024, with the act numbers).
- Land: 33.551 m² (same regulations).
- Phone: 0264-259003 (same regulations). Contact links to the official contact page.
- Years of work on the Mausoleum: "aproape două decenii" (Mausoleum page).
- Annexes are named without letters.
- The Castle's style is described, not named.
- For Berta Boncza's widowhood the year is given, not the age.

Goga's politics: the page repeats what the museum itself publishes about his antisemitic policy and the far-right drift of the 1930s, with attribution. Do not soften or extend it without a source.

## Questions for the museum (dashed boxes, block `missing`)

- Vizitare: when does the museum reopen and with which hours, how does one get there and park, what is the accessibility, how are guided tours booked and priced, and can the Mausoleum and the wooden church be seen during the works?
- Domeniul: can the museum send the history, photographs and programme of the summer theatre?
- Ady Endre și Berta Boncza: can it send text and photographs for a page about Berta Boncza?
- Colecții: can it send descriptions and photographs of the decorative art, history, medals and natural science collections?
- Which phone number should be published?

## Where to change what

| To change | Edit |
| --- | --- |
| Closure text, hours, prices, address, phone, residents | `content/globals/museum.json` |
| Menu and footer columns | `content/globals/header.json` |
| A page | `content/pages/<address with / written as -->.json` |
| An event or exhibition | `content/events/`; `list` chooses the list; without `body` it links to the official page |
| "No upcoming event", with the date checked | `content/pages/home.json`, `content/pages/evenimente.json` |

When the museum reopens: change `closure` in `museum.json`, remove the strip in `src/muzeu/Chrome.tsx`, and use the parts `dates.ts` and `useNow.ts` for "open now".

## Reusable

- `Video.tsx`: a YouTube video that loads only when asked for.
- `EventPage` is served by the `[...slug]` route, so two lists (events and exhibitions) need no routes of their own.
- `.loggia` in `globals.css`: portraits in the five arches of the Castle's loggia, the site's motif.
- `Picture` in `ui.tsx` reads `variants[]` from `add-photos.mjs`. Figures are capped at 1.35 times the picture's own width, so small historic photographs stay sharp.
- `focusPhone` in a media file: a second focal point for the narrow card picture on phones. Photos of two books side by side otherwise show the empty table between them.
- Alegreya Sans has old-style figures by default: set `font-variant-numeric: lining-nums`.
- The emblem `public/castel.svg` is redrawn from the museum's own.

## Fixes after the independent check, 22 December 2026

- The four figures on the home page have a source link each (`source` on a `facts` item). 14.310 items and 19.457 visitors are in the scanned 2024 activity report, pages 2 and 4 (read by OCR); 309 is on the Colecții page; "peste 6.000 de volume" is in the text of the exhibition „Două cărți în franceză”.
- "Guestbook" is now "Cartea de oaspeți"; the link still goes to the official page.
