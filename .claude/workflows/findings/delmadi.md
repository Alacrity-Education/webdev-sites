# delmadi

Source: https://www.delmadi.ro/ (Romanian only), read on 22 and 23 December 2026. There is no `robots.txt` (404), no terms page and no
notice about reuse. The club has a second website, csdelmadi.ro, whose `robots.txt` refuses Claude: it was not read and is not linked.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | "Acasă" group: `/`, `/tarife`, `/tarife#regulament`, `/despre-noi` |
| Home > Echipa Delmadi | `/despre-noi#echipa` |
| Cursuri > Initiere copii si adulti | `/cursuri` |
| Cursuri > Performanta | `/cursuri#performanta` |
| Cursuri > Aquagym | `/aquagym` |
| Recuperare medicala | `/recuperare-medicala` |
| Competitii | `/competitii`; the pages for 2015 to 2019 are linked |
| Cantonamente | `/cantonamente` |
| Presa > Scrisa, Audiovizuala | links to the official pages |
| Contact | `/contact`, the button in the header |
| Side column: saunas, jacuzzi, massage, hotel | "Spa și hotel" group: `/spa-si-hotel` |
| Side column: rules, about, form 230, privacy | `/tarife#regulament`, `/despre-noi` |
| Side column: results until 2022 | link to the official home page from `/competitii` |

## Questions for the complex

- Hours and prices are those of the home page, dated 5 November 2026 on the site. Are they current for aquagym (410 and 485 lei) and the hotel (320 and 270 lei)?
- What does each hotel price include, and is it for a room?
- How does the 100 lei entry for pensioners, pupils and students apply, beside the 95 lei adult entry? Both are shown.
- Can people who cannot swim join aquagym, and in which pool? Until then `/aquagym` and `/tarife#regulament` ask them to speak to the reception first.
- Is the jacuzzi included in the adult entry?

## Open placeholders

- Hours on legal holidays and in the winter holidays; sauna hours on Tuesday and Thursday.
- Price for children taller than 1.20 m.
- Days and hours of the swimming lessons, youngest age, size of groups; days for fitness-aerobic and Tabata.
- Performance group: training, conditions, coaches.
- Medical recovery: services, specialists, hours, prices, referral.
- Hotel: photos of the rooms, arrival and departure hours, breakfast, whether the price is for a room.
- Whether other teams can come for a training camp, and on what terms.
- Dates of the next competitions.
- Portrait of Marinela Zaharia; photos of the building, the dry sauna and the salt sauna.

## For the next site

- The photos of the official slider have words printed on them. The committed copies are crops without the words and without people
  shown closely; `content/photos.ts` names each original.
- The logo is small. The same swimmer stands about 380 px wide, white on blue, on the banner of the 2025 competition: enlarging that ten times,
  blurring it, thresholding it and tracing it with `potrace` gave a clean SVG of 4 KB.
- `Today` in `src/components/Program.tsx` shows the hours of today, or of tomorrow after closing. Between 20 December and 8 January it adds
  that holiday hours are not published. It never says "open now", because the published hours carry no date.
- The server sends `Last-Modified` for every page and PDF. It gives a date for hours and prices that carry none.
