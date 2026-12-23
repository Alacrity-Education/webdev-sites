# libertrans

Liber Trans Com, Giurgiu: town bus timetables, bus station, passenger transport, tyre service.
Source: https://www.libertrans.ro/, read on 23 December 2026. No robots.txt rules, no terms page, no notice of a move.

## Original menu and where it went

The original menu is flat, in Romanian only. Order and labels are kept (with diacritics).

| Original | Here |
| --- | --- |
| Acasa | `/` (addresses also in `/contact` and the footer) |
| Despre Noi | `/despre-noi` |
| Program | `/program`, and today's timetable on the home page |
| Propuneri Colaborare | `/propuneri-colaborare`, with a link to the official form |
| Pentru Angajare | `/pentru-angajare`, with a link to the official form |
| Contact | `/contact` |

## Timetables

- `content/timetable.ts` holds every pair of times from the three pictures. 211 entries, compared with a second reading by script and once more with enlarged pictures: no difference.
- The pictures have no date. The site shows the date of the files (21 March 2024) and asks visitors to phone.
- A pair can mean two departures or a departure and an arrival: the picture does not say, and the site says so. "DAS" after a time is kept as printed.
- From Monday to Friday, legal holidays use the Saturday timetable, as the picture says. The home page picks the day in Romanian time (`src/site/today.ts`).

## Where official pages differ

- Registered office: Str. Gloriei nr. 7 in the timetable pictures (2024), Str. Plevnei nr. 2 on the page "Acasa" (no date). The newer one is shown first, both on `/contact`.
- Phones: the Contact page gives 0761 947 847 and 0762 268 796 (used everywhere); 0246 216 736 is from the timetable pictures. A further mobile number appears only in old pictures and is left out.

## Shown with their source

- Tourist transport ("linie intern și internațional") stands only in the picture on "Acasa"; it is on `/despre-noi` with that source.
- "Zeci de mii de persoane" is the firm's own figure, quoted on `/propuneri-colaborare` with a link.
- "DAS" is also one end of line T4 in the title of its column; the meaning after a time stays unexplained.

## Open placeholders

- stops, fares and passes, validity date of the timetables
- hours of the county and Bucharest lines
- opening hours of the bus station, the tyre service and the dispatcher
- list of vehicles; car hire: the official site only names it ("rent a car")
- open jobs
- prices, sizes and duration of advertising on the buses
- a large photograph: the first screen uses a drawing of the bus from the logo

## For the next site

- One small table per bus line in a CSS grid (8, 4 or 2 across) keeps timetables readable at 320 px without a second copy for phones: `src/components/DayTable.tsx`.
- For a very small logo, trace the letters with `potrace` and redraw simple shapes by hand over the trace; the redrawn shape is clean enough for a large first screen.
- Diagonal stripes at a fixed angle: `linear-gradient(133deg, ...)` with hard stops, no SVG needed.
