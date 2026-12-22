# teatrulandreimuresanu

Official website: https://www.tam.ro/ (Romanian, English, Hungarian). Read on 22 December 2026. Its `robots.txt` allows everyone, with no crawl delay for us. The footer says "© Teatrul „Andrei Mureșanu” 2024. Toate drepturile rezervate"; the items "GDPR" and "Termeni și condiții" open no text.

## Original menu and where each item went

The original menu is flat, in three languages; two of its pages are long, so their sections became dropdowns.

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Despre: Despre TAM | `/despre` |
| Despre: Sala Arta, Sala Atelier, Tehnic | `/sali` |
| Despre: Echipa TAM, Regizori, Manager, technical and administrative teams | `/echipa` |
| Despre: Informații interes public, GDPR, Termeni și condiții | `/informatii-publice` |
| Program lunar (home page, PDF) | `/program`, with the dates announced for October to December 2026 |
| Program: Repertoriu curent | `/repertoriu`, one page per show (20) |
| Program: Festivaluri și evenimente speciale | `/festivaluri` |
| Arhivă | `/arhiva`, one page per show (12) |
| Presă | `/presa` |
| Contact | `/contact` |
| Booking phone (Contact) and ticket platform (November programme) | `/bilete`, the highlighted button |

English is under `/en`, Hungarian under `/hu`, with the same pages. `src/site/i18n.ts` holds the address table.

## Photos: decision needed

- The photos, portraits and the logo of the official website are served by `static.wixstatic.com`. `https://static.wixstatic.com/robots.txt` answers 403, and `AGENTS.md` leaves such cases to Alex. No file from that host is linked or committed here.
- The pictures used come from PDF files served by www.tam.ro itself: posters, festival posters and the 3D sketches from the 2022 and 2023 activity reports, cropped and converted. The logo was redrawn from the November 2026 programme. The building on the home page is our own drawing after the sketches.
- Shows without a poster in those files have a plain coloured card. If the photos are approved, add a `content/media/` record per show and set `poster`; portraits can go on `/echipa`.

## Sources that differ, and what was used

- Sakura Sandwich: premiere 9 October 2023 (Hungarian page and the 2023 activity report); the Romanian page says 2024.
- Menajeria de sticlă: January 2025, as on the English and Hungarian pages.
- Credits, dates and durations come from the Romanian page in all three languages; translations differ in a few of them.
- Sala Arta: 100 seats on the website; the 2023 report says usually 100, at most 120. Both are shown.
- Phone numbers are those on the contact page; the activity reports have older ones.
- Spelling of names was made uniform (Tennessee Williams, Tiago Rodrigues, Ella Hickson, Bakó Zsigmond and others).
- English archive pages show the Romanian description, marked as such. Titles in English for two shows come from the press page.
- A few words of the English and Hungarian show descriptions were corrected against the Romanian text (De treci codrii, Sakura Sandwich, Blasted).

- Mein Kampf is a co-production with Teatrul Masca according to the November 2026 programme; the show page does not say it.
- English is served to clients that send no `Accept-Language`: request the Romanian pages with `Accept-Language: ro`.

## Open placeholders

- Monthly programme after November 2026.
- Current prices, box office hours, discounts (the 2023 prices are shown with their year).
- Portraits; technical and administrative teams.
- Activity reports and pay statements for 2020, 2021 and 2024; wealth statements 2020 to 2024; GDPR text and terms.
- Opening date of Sala Atelier, technical equipment, access for people with disabilities.
- Address of the article on "La Ronde"; 2025 and 2026 festival editions.

## For the next site

- Activity reports are a good source of posters: `pdfimages -list` first, then `pdfimages -all`.
- Three languages fit in one catch-all route per language (`src/app/(xx)/xx/[[...slug]]/page.tsx`) that calls the same views; one table translates the addresses, so the language switch stays on the page.
- A logo printed at 300 dpi in a programme PDF is sharp enough to redraw as polygons.
- `agenda.liternet.ro` answers 403 to scripts; the link comes from the official press page and was not checked.
