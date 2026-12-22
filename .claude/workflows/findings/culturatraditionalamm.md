# culturatraditionalamm

Centrul Județean pentru Conservarea și Promovarea Culturii Tradiționale „Liviu Borlan” Maramureș.
Official site: https://cultura-traditionala.ro/ (Romanian only). Facts checked on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/`, through the logo |
| Despre noi | group; its page is `/despre-noi`, first in the panel |
| – Informații de interes public | `/informatii-de-interes-public` |
| – Declarații de avere și de interese | external link to the official page |
| – Achizitii (empty page) > Program anual | `/achizitii` |
| – Achizitii > Anunturi | `/achizitii#anunturi` |
| – SNA 2021-2025 | `/informatii-de-interes-public#sna` |
| Evenimente | group (its own page holds only a heading) |
| – Noutăți | `/noutati` |
| – Manifestări culturale | `/evenimente`: the 2026 calendar as text |
| Activitate | group (its own page holds no text) |
| – Cercetare, Tele-Cercetare, Conferințe, Fotoetnografica, Târguri, Meșteri populari, Editura Ethnologica, Ansamblul | one page each, same order |
| Școala Populară de Artă | `/scoala-populara-de-arta` |
| Memoria Ethnologica | `/memoria-ethnologica` |
| Contact | `/contact`, the one button, so it comes last |
| Harta mesteri | `/harta-mesterilor`, before Contact |
| Footer: Politica de confidențialitate | external link in the footer |

## Open placeholders

- Office hours and public hours of the centre and of the school's secretariat
- Days and times of the December 2026 events; the 2027 calendar
- School: current enrolment period, timetable, minimum age, fees; confirmation of the Piața Libertății address
- Craftspeople: amounts of the registration, card and yearly fees
- Fairs from 2023 on; research plan after 2020; conferences after 2018; Fotoetnografica after 2016
- Book prices and how to buy; the journal's archive and rules for authors
- Ensemble: rehearsals, how to join, recent shows

## Where official pages disagree

- Memoria Ethnologica: B+ (2010) on the journal page, C (2011) on Despre noi. C is shown, as the newer one.
- School subjects: the current staff list is shown; the 2020 notice has more (for example choir, viola, double bass, engraving).
- The 2026 calendar names the school opening of October 2026 „anul educațional 2025-2026”. The year is left out here.
- The school is „de Artă” and „de Arte”. „Școala Populară de Artă” is used.
- Despre noi also mentions an ensemble „Florile Maramureșului”; the ensemble's own page says „Flori din Maramureș”.

## Notes for the next site

- `content/events` allows entries with only a month: `start` and `end` bound the month and `when` is the text shown.
  The list splits into current and past in the browser, in Romanian time.
- `src/site/CraftMap.tsx` is a searchable list with a county map. Data: `content/globals/mesteri.json`. Outlines:
  `public/harta.svg`, simplified and regrouped by zone from the centre's own map. The dots are for the mouse and touch;
  the same choice is in the „Localitatea” list for keyboard and screen readers.
- Photos are linked. The logo is redrawn as SVG from the published 512 px file; `og.jpg` is a crop with a title.
- With six entries and a long name, the bar needs 1320 px; below that the menu is a list.
- In zsh, `"$R:src/..."` is read as a modifier. Write `"${R}:src/..."`.

## Second check, 22 December 2026

- Themes and aims on `/cercetare` come from the 2020 plan, so their headings now carry the year.
- A book cover with recognisable young people was replaced by another cover. Look at covers at full size, not only as thumbnails.
- The film list and the library figure on `/despre-noi` come from the official pages „Participări și rezultate” and „Despre noi”.
- Zone names on the county map are larger on every width: text in an SVG shrinks in a half-width column too, not only on phones.
