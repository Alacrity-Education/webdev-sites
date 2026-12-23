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

- Timetable date: five of the nine pictures carry an upload stamp of January 2022, the other four none. The page says 2022 and asks visitors to phone first.
- Carei – Berveni: the weekend table is headed "Sâmbătă", its file name also says Sunday. Shown as Saturday, with a request to phone about Sunday.
- Tășnad – Săcășeni: one table is for every day, a second for Saturday and Sunday with Satu Mare instead of Tășnad. Both are shown, with a request to phone about weekends.
- Sărăuad and Chegea are in the name of the line, but no times are published for them.
- Runs printed in bold go via Foieni – Urziceni – Carei; here they have an asterisk.
- The home page has seat ranges only for minibuses (14–30) and coaches (50–68), so the photos do not name a seat count.
- Three exterior photos of the grey coach show another operator's livery and are left out; its interior is shown.
- The press release names a contact person; that part is left out.
- The Facebook address was not opened. The original home page sends visitors there for prices and the timetable, so Program does too.

## For the next site

- Structure: `content/lines.ts` + `Timetable.tsx` (times as a grid, not a table; needs no stacking on phones) and `Network.tsx` (transit-style scheme of the lines as an SVG, about 40 lines).
- Weebly: `<name>_orig.jpg` is the large copy of a photo, `<name>.jpg` the 400 px one. Both work in `srcset`.
- Look different from the others of this trade: purple and yellow, Archivo, a wide photo with the title under it.
