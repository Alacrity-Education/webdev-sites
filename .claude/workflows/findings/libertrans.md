# libertrans

Liber Trans Com, Giurgiu: town bus timetables, bus station, passenger transport, tyre service.
Source: https://www.libertrans.ro/, read on 23 December 2026.

## Original menu and where it went

The original menu is flat, in Romanian only. Order and labels are kept.

| Original | Here |
| --- | --- |
| Acasa | `/` (addresses also in `/contact` and the footer) |
| Despre Noi | `/despre-noi` |
| Program | `/program`, and one timetable at a time on the home page |
| Propuneri Colaborare | `/propuneri-colaborare`, with a link to the official form |
| Pentru Angajare | `/pentru-angajare`, with a link to the official form |
| Contact | `/contact` |

## Timetables

- `content/timetable.ts` holds every pair of times from the three pictures. 211 entries, compared with a second reading by script and once more with enlarged pictures: no difference.
- The site gives the date of the picture files under each heading and asks visitors to phone.
- Pairs of times and "DAS" are kept as printed. No "next time" is marked.
- From Monday to Friday, legal holidays use the Saturday timetable, as the picture says. The home page picks the day in Romanian time (`src/site/today.ts`).

## Questions for the company

- Are the two times of a pair departures from both ends, or a departure and an arrival? What does "DAS" after a time mean?
- Which timetable is valid now?
- Is the registered office Str. Gloriei nr. 7 or Str. Plevnei nr. 2? Both are on `/contact`.
- Is 0246 216 736 still in use? It comes from the timetable pictures.
- Does the company offer car hire? It is not on the site until the company confirms it.
- Which stops, fares and passes apply, and from what date are the timetables valid?
- What are the hours of the county and Bucharest lines, the bus station, the tyre service and the dispatcher?
- Which vehicles are in use, and which jobs are open?
- What are the prices, sizes and duration of advertising on the buses?
- Can the company send a large photograph? The first screen uses a drawing of the bus from the logo.

## Other choices

- "Zeci de mii de persoane" is the firm's own figure, attributed to it on `/propuneri-colaborare`.
- The bus on `/despre-noi` is the upper part of one of the four views in the firm's picture, without the contacts painted on it.

## For the next site

- One small table per bus line in a CSS grid (8, 4 or 2 across) keeps timetables readable at 320 px without a second copy for phones: `src/components/DayTable.tsx`.
- For a very small logo, trace the letters with `potrace` and redraw simple shapes by hand over the trace; the redrawn shape is clean enough for a large first screen.
- Diagonal stripes at a fixed angle: `linear-gradient(133deg, ...)` with hard stops, no SVG needed.
