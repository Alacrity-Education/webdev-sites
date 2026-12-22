# culturabraila: findings

Site: Centrul Cultural și de Agrement „Chira Chiralina” Brăila, Romanian only (the original has one language).
Source: https://www.culturabraila.ro/ , read on 22 December 2026. robots.txt closes only `/wp-admin/`, no crawl delay.

## Original menu and where each item went

The original menu is flat, nine items. Order and labels are kept; two pairs are grouped and Home is the logo.

| Original item | Here |
|---|---|
| Home | `/` (logo, and „Acasă” in the footer) |
| Despre noi | `/despre-noi` |
| Agenda culturală | Agenda culturală ▾ `/agenda-culturala`; the year filters are links under `#arhiva` |
| Anunțuri | Informații publice ▾ `/anunturi` |
| Oferta educaţională | Oferta educațională ▾ `/oferta-educationala` |
| Clubul de lectură „Coperţi” | Oferta educațională ▾ `/clubul-de-lectura` |
| Plimbări pe Dunăre | `/plimbari-pe-dunare` |
| Informații publice | Informații publice ▾ `/informatii-publice` |
| Contact | `/contact` |
| Contact form | Phone and e-mail links |
| Not in the menu: `/noutati/`, `/informatii-de-interes-public/` | Links at the end of `/anunturi` |

New: the section „Festivaluri și concursuri”, made from the event notices and Despre noi.

## Open placeholders (yellow „De completat” on the pages)

- Courses: timetable, fees, ages, enrolment form
- Reading club: meeting days, who can join and how
- Cruises: days, hours and price for 2027; boarding place
- Memorialul „Maria Albuleț”: date of the last edition
- The two branches: opening hours and activities

- „It’s Christmas Time”, 22 December 2026: hour, performers, entry
- „Revelion în aer liber”, 31 December 2026: artistic programme, entry

On 22 December 2026 the official agenda listed no upcoming event. These two dates come from requests for quotes on the
announcements page, and their pages say so. After 31 December the agenda shows „Niciun eveniment viitor” with the date checked.

## Differences between official pages, and what was used

- Cruise ticket: 35 lei on the cruise page (July 2026), 30 lei in HCLM 467 of 31 July 2025. The newer page is used.
- Boat hire per hour, under way / stationary: Chira Chiralina 670 / 174 on the page, 633,56 / 164,84 in HCLM 467; Lacu Sărat 1621 / 680 on the page, 1648,36 / 691,49 in HCLM 467. The page is used.
- Cruise sign-up hours (Mon–Thu 08:30–16:30, Fri 08:30–12:00) differ from the office hours (Mon–Fri 08:00–16:00). Both are shown, each with its label.
- Sânziene 2026: the text says the former Matukis house courtyard, str. Oituz 5; the poster says Casa Goangă. The text is used and the poster is mentioned.
- Întâlnirea epigramiștilor 2025: the event field says 5 October, the text says the gala was on 4 October. 4 October used.
- Leru-i, Doamne, ler! 2025: the text says it is streamed on Facebook, so the place is „Online”.
- Folk de seară: the year in the text differs from the event field in 2025 and 2026; the event field is used. The last cruise day is printed 26.07.2025; the Sunday in 2026 is used.
- Reorganisation decision: HCLM 570/2024 in the document list, HCLM 530/2024 in the regulations. The document list is used.
- Pages written before 2025 use the former name, Casa de Cultură a Municipiului Brăila. The current name is used.
- The manager's name comes from the tariff annex signed in July 2025; the website has no staff page.

- The November 2026 request for accommodation names two more events that the agenda does not list: the festival „Anii trec, tradițiile rămân” (guests on 28–30 November) and the winter fair (26 November 2026 – 10 January 2027). The place and organiser are not stated, so they are not shown.
- „Vocile care unesc” (21 March 2026) is a second official notice about Armonifest; there is one page for both.
- HCLM 726 (150 scanned pages) covers only port and boat tariffs: no course fees and no boarding place.

## Photos

- Own copies: the house by day (lightened, cropped), the house at night (cropped, smaller), both boats, the choir and the guitars (blue frame cropped off), the choir at Sfântu Gheorghe (cropped), the Sânziene poster (converted).
- On the Lacu Sărat photo the faces of the people on deck are blurred, because some may be children.
- The boats are identified by the name on the hull.
- Linked: the Armonifest, Umoriști and Dor de Basarabia posters and the Epigramiști audience.
- Not used: posters and photos with names or faces of young performers (Folk de seară, Dragobete, Dor de România Mare, Zâmbete între linii, Seară de Mai), and the stock photos of readers. Those events get a date card.
- A cruise contact person, a mobile number and a private e-mail address on the official page are left out.

## How this branch is built

The same way as centrulculturaldeva: no CMS layer or blocks, plain React, one stylesheet, 0 `tsc` errors.

| To change | Edit |
|---|---|
| Menu, contact details, documents, notices, festivals | `src/site/facts.ts` |
| An event | `content/events/<date>-<slug>.json` |
| Cruise hours, prices, boats | `src/app/plimbari-pe-dunare/page.tsx` |
| Colours, type, layout | `src/site/site.css` |

- The motif is the eight-pointed star on the facade of Casa Goangă (`Star` in `ui.tsx`). It is used only on date cards.
- The phone menu is used below 1240 px, because the labels are long.

## For the next site

- Read the requests for quotes too: scanned PDFs there gave dates and places of events missing from the agenda.
- A dark photo can be lightened evenly with `magick in.webp -level 0,46% out.jpg`.
- `Pic` in `src/site/components/ui.tsx` takes both record shapes: `variants` from `add-photos.mjs` and `sizes.small` for linked photos.
- For screenshots, answer the linked photos from local files with Playwright's `page.route`, so the official site gets no extra requests.

## Fixed after the independent check, 22 December 2026

- `/plimbari-pe-dunare` gives the source of the prices and the values in HCLM 467.
