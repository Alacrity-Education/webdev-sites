# culturabraila: findings

Site: Centrul Cultural și de Agrement „Chira Chiralina” Brăila, Romanian only (the original has one language).
Source: https://www.culturabraila.ro/ , read on 22 December 2026. robots.txt allows the pages used, no crawl delay.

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

## Questions for the centre (yellow „De completat” on the pages)

- Courses: timetable, fees, ages, enrolment form?
- Reading club: meeting days, who can join and how?
- Cruises: days, hours and price for 2027; boarding place?
- Memorialul „Maria Albuleț”: date of the last edition?
- The two branches: opening hours and activities?

- „It’s Christmas Time”, 22 December 2026: hour, performers, entry?
- „Revelion în aer liber”, 31 December 2026: artistic programme, entry?

These two dates come from requests for quotes on the announcements page, and their pages say so. After 31 December the agenda shows „Niciun eveniment viitor” with the date checked.

## Questions on prices, dates and names

- Cruise ticket: is it 35 lei? The cruise page (July 2026) is used.
- Boat hire per hour: are the figures of the page right (Chira Chiralina 670 / 174, Lacu Sărat 1621 / 680)? The page is used.
- Cruise sign-up hours (Mon–Thu 08:30–16:30, Fri 08:30–12:00) and office hours (Mon–Fri 08:00–16:00) are both shown, each with its label.
- Sânziene 2026: the former Matukis house courtyard, str. Oituz 5, or Casa Goangă? The text is used and the poster is mentioned.
- Întâlnirea epigramiștilor 2025: was the gala on 4 October? 4 October is used.
- Leru-i, Doamne, ler! 2025: the place is „Online”.
- Folk de seară 2025 and 2026: are the dates of the event field right? They are used, and Sunday 2026 for the last cruise day.
- Which reorganisation decision applies: HCLM 570/2024 or 530/2024? The document list is used.
- The current name is used.
- Is the manager's name current? It comes from the tariff annex signed in July 2025.

- The November 2026 request for accommodation names two more events: the festival „Anii trec, tradițiile rămân” (guests on 28–30 November) and the winter fair (26 November 2026 – 10 January 2027). Where are they held and who organises them? They are not shown.
- „Vocile care unesc” (21 March 2026) is a second official notice about Armonifest; there is one page for both.

## Photos

- Own copies: the house by day (lightened, cropped), the house at night (cropped, smaller), both boats, the choir and the guitars (blue frame cropped off), the choir at Sfântu Gheorghe (cropped), the Sânziene poster (converted).
- On the Lacu Sărat photo the faces of the people on deck are blurred, because some may be children.
- The boats are identified by the name on the hull.
- Linked: the Armonifest, Umoriști and Dor de Basarabia posters and the Epigramiști audience.
- Not used: posters and photos with names or faces of young performers (Folk de seară, Dragobete, Dor de România Mare, Zâmbete între linii, Seară de Mai), and the stock photos of readers. Those events get a date card.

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

- Read the requests for quotes too: scanned PDFs there give dates and places of events.
- A dark photo can be lightened evenly with `magick in.webp -level 0,46% out.jpg`.
- `Pic` in `src/site/components/ui.tsx` takes both record shapes: `variants` from `add-photos.mjs` and `sizes.small` for linked photos.
- For screenshots, answer the linked photos from local files with Playwright's `page.route`, so the official site gets no extra requests.

## Fixed after the independent check, 22 December 2026

- `/plimbari-pe-dunare` gives the source of the prices and the values in HCLM 467.
