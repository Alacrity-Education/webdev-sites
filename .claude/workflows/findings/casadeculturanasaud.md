# casadeculturanasaud: Casa de Cultură „Liviu Rebreanu” Năsăud

Source: https://www.casadeculturanasaud.ro/ (read 2026-12-22). `robots.txt` allows everything but `/acasa/`.
Live: https://casadeculturanasaud.webdev.alacrity.ro

## Menu

The original has no groups, so the menu is flat. It has a top bar (Acasă, Istoric, Despre noi, Academicienii Năsăudeni, Contact)
and a longer list behind the menu button and in the footer. Both are one menu here.

| Original | Here |
| --- | --- |
| Acasă | the logo |
| Istoric, Despre noi, Academicienii Năsăudeni | pages with the same names, same order |
| Evenimente | `/evenimente`, after them |
| Acte Constitutive | `/acte-constitutive`, with links to the three official PDFs |
| Contact | `/contact`, the highlighted button |
| Politică de confidențialitate | footer, link to the official page |
| Hartă site | left out: the footer lists every page |
| 21 biographies | `/academicienii-nasaudeni/<name>`: a short version, linked to the full official one |
| 6 event posts | 5 pages in `/evenimente`: the announcement and the thank-you text of Maial 2023 are one event |
| Photo galleries | the photos of adults, on the pages they belong to |
| Contact form | telephone and e-mail links |

## How the site is built

Started from `casadeculturafagaras`: `blockType` in `content/pages/` maps to `src/blocks/casa/`, types and readers are in `src/components/casa/`.

| Change | File |
| --- | --- |
| Add an event | `content/events/<id>-<slug>.json`; it moves to the past list by itself. `dateText` replaces a date the source does not give in full |
| 2024 calendar, 2025 list | `content/pages/5-evenimente.json` |
| "Checked on" date | the box in `src/components/casa/EventList.tsx` |
| Academicians | `content/academicieni/`; ids follow the alphabetical order of surnames |
| Phone, e-mail, Facebook | `content/globals/footer.json`, and the text of `content/pages/1-home.json` |
| Menu | `content/globals/header.json` |

Style: red from the façade, near-white, Archivo. The motif is the façade's vertical slats: in the logo, on events without a photo and
above the footer. The institution publishes no logo; `public/sigla.svg` is ours, a roof over slats.

`public/harta.svg` is drawn from OpenStreetMap data (`api.openstreetmap.org/api/0.6/map?bbox=…`); its labels are in `src/blocks/casa/Visit.tsx`.

## Images

All photos are linked from the official site. The only changed copy is `public/og.jpg`, the share image, cropped from `Casa-de-Cultura-3.jpg`.
The Maial photos and posters show pupils, so both Maial events have no photo. The dancers in „Miorița” belong to Ansamblul „Mureșul”, not to the
house's own „Someșana”; the captions say so.

## Sources outside the house's website

| Used for | Source |
| --- | --- |
| Calendar of 2024 | the mayor's report for 2024, pages 19–20 |
| Zilele Năsăudului 2025, „De Ispas la Năsăud”, the director | Consiliul Local decision of 11 April 2025 |

## Where the official pages disagree

| Subject | Sources | Here |
| --- | --- | --- |
| Head of the house | "manager Nistor Ionuț" (2023 post), "director Nistor Ioan" (council decision, 2025) | the 2025 one, with a placeholder |
| Death of Nicolae Drăganu | 1938 (list), 18 December 1939 (his biography) | 1939 |
| Age of the Maial | 138th edition (2023), "over 152 years" (report for 2024) | edition numbers only, with their year |
| Book launch of Ștefan Ghioc, 2024 | "1 September", but listed after 6 September | 1 September |
| Elie Miron Cristea as prime minister | "1927–1939" in his biography, which also has him regent in 1927–1930 | no years |

## Open placeholders

- Opening hours, where tickets are sold, prices.
- Hall: seats, equipment, hire.
- Upcoming events; the rest of 2025 and all of 2026; the date of „De Ispas la Năsăud” in 2025.
- Clubs and courses that are open now, with fees and enrolment.
- Ansamblul „Someșana”: photos, leader, rehearsals, enrolment.
- Current director and team.
- Budget, activity report and Law 544/2001 information.
- The year of Balul Majoratului (the post says only "19 aprilie").
- Dumitru Protase: the official page gives only the year of birth; confirm that it is current.

## For the next site

- Look at each photo yourself: a file list can attach the right description to the wrong file.
- Overpass answered 406 to curl's default User-Agent; the main OpenStreetMap API gave the same data for a small area.
- The mayor's yearly report can also list a cultural house's events, with dates.
- `menu-test.mjs` needs at least one dropdown. For a flat menu, test the phone list by hand.
- At 320 px measure the header with the menu open too: "Închide" is wider than "Meniu", and the overflow check runs with it closed.
- An announcement proves what was planned, not what took place: write "a fost anunțat" unless a later report confirms it.
