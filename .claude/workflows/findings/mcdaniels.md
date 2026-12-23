# mcdaniels

Mc Daniels (SC MC DANIELS SRL), passenger transport, Satu Mare and Carei. Source: mcdaniels.ro, read on 23 December 2026.
Five pages, Romanian only, flat menu. robots.txt allows reading; no terms page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/`. Its section "Transport ocazional" has its own page, `/transport-ocazional`; its press release is on `/anunturi` |
| Program | `/program`: nine timetables, retyped from pictures into `content/lines.ts` |
| Flota | `/flota`: the same five groups of photos |
| Contact | `/contact` |
| Anunțuri | `/anunturi`: Wi-Fi, press release of 1 August 2021, link to Facebook |

## Open placeholders

- Ticket prices, addresses of the stops, service on public holidays.
- Hire rates and conditions.
- Seats and equipment of each vehicle.

## Decisions

- Timetable date: "Orar din 2022" stands only under the tables whose picture was uploaded in January 2022 (`year` in `content/lines.ts`); the other four say "Orar publicat de firmă". The request to phone stands above the times, and the links of the home page lead to the top of that page. Question: from which date is each timetable valid?
- Carei – Berveni: the weekend table is shown as Saturday. Question: does the line run on Sunday too?
- Tășnad – Săcășeni: both published tables are shown. Question: which one is valid on Saturday and Sunday?
- Question: at what times does the line stop in Sărăuad and Chegea?
- Runs printed in bold go via Foieni – Urziceni – Carei; here they have an asterisk.
- Seat ranges are given only for minibuses (14–30) and coaches (50–68). Question: how many seats has each vehicle in the photos?
- Three exterior photos of the grey coach are left out, because the name of another operator can be read on them; its interior is shown.
- The press release names a contact person; that part is left out.
- The Facebook address was not opened. The original home page sends visitors there for prices and the timetable, so Program does too.

## For the next site

- Structure: `content/lines.ts` + `Timetable.tsx` (times as a grid, not a table; needs no stacking on phones) and `Network.tsx` (transit-style scheme of the lines as an SVG, about 40 lines).
- Weebly: `<name>_orig.jpg` is the large copy of a photo, `<name>.jpg` the 400 px one. Both work in `srcset`.
- Look different from the others of this trade: purple and yellow, Archivo, a wide photo with the title under it.
