# palatulcopiilorsatumare

Source: https://palatulcopiilorsatumare.ro, read on 22 December 2026. No robots.txt (404), no notice of a move. Romanian only.

## Original menu and where it went

The original menu has four items and no groups. Labels and order are kept. Two items became dropdowns, because their
pages hold several separate topics that parents look for.

| Original | Here |
| --- | --- |
| Despre noi (also the front page) | `/despre-noi`; the front page is new |
| Relații publice: Noutăți | `/noutati` |
| Relații publice: Înscrierea elevilor | `/inscriere`, also the highlighted button |
| Relații publice: Documente administrative, manageriale | `/documente`; files open on the official site |
| Relații publice: Orar cercuri (PDF) | `/orar`, typed in from the PDF |
| Relații publice: Conducerea | `/despre-noi#conducerea` |
| Cercuri | `/cercuri`, plus one page per club |
| Cercuri: Concursuri și evenimente | `/cercuri#concursuri`, placeholder |
| Contact, Legături utile | `/contact` |

## Open placeholders

- Whether the clubs are free or have a fee.
- Days on which enrolment is open; where to enrol for Negrești-Oaș and Tășnad.
- Address and phone of the clubs in Negrești-Oaș and Tășnad.
- Director's audience hours for 2026-2027 (last published: 2024-2025).
- Enrolment form for 2026-2027 (the published one is for 2024-2025).
- Timetable of Muzică folk; ages or levels of six other clubs; descriptions of the clubs without a presentation.
- Competition results, upcoming events, current state of the smart lab.
- Organigram, annual evaluation report, managerial plan, educational offer.

## Sources that differ (shown on the site)

- Muzică folk is in the list of clubs but not in the timetable; Radiogoniometrie is the other way round. Both are shown.
- The folk dance teacher is Magyar Daniel in the list and Magyar David in the timetable.
- The medical certificate is asked for in the enrolment form, not in the list of documents on the page.
- Ages come from the 2026-2027 timetable, not from older club presentations.
- The people in charge of the two clubs come from the 2024-2028 development plan; the current list of clubs does not name Fanea Aurel.

## For the next site

- `content/cercuri.json` holds each club with its timetable as `"15-16.30|group"`. `/cercuri`, `/orar` and the club pages all read it.
- The four fields (artă, muzică, dans, știință) are our grouping, taken from the four windows of the house in the logo.
- The timetable PDF contains a larger logo (466 px) than the website.
- `images/fanfara.jpg` shows folk dance and `images/pian.jpg` modern dance. Look at photos before writing the alt text.
- Six more photos come from the club presentations (`pdfimages -all`), converted to WebP.
