# palatulcopiilorsatumare

Source: https://palatulcopiilorsatumare.ro, read on 22 December 2026. Romanian only.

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
| Cercuri: Concursuri și evenimente | `/cercuri#concursuri`, to be filled in |
| Contact, Legături utile | `/contact` |

## Questions for the palace

- Are the clubs free or is there a fee?
- On which days is enrolment open, and where does one enrol for Negrești-Oaș and Tășnad?
- What are the address and phone of the clubs in Negrești-Oaș and Tășnad?
- What are the director's audience hours for 2026-2027?
- Which enrolment form applies for 2026-2027?
- What is the timetable of Muzică folk, the ages or levels of six other clubs, and the presentation of each club?
- What are the competition results, the upcoming events and the state of the smart lab?
- Can the palace send the organigram, annual evaluation report, managerial plan and educational offer?
- Are Muzică folk and Radiogoniometrie offered this year? Both are shown.
- Is the folk dance teacher Magyar Daniel or Magyar David?
- Is a medical certificate needed at enrolment?

## Sources used

- Ages: the 2026-2027 timetable.
- The people in charge of the two clubs: the 2024-2028 development plan.

## For the next site

- `content/cercuri.json` holds each club with its timetable as `"15-16.30|group"`. `/cercuri`, `/orar` and the club pages all read it.
- The four fields (artă, muzică, dans, știință) are our grouping, taken from the four windows of the house in the logo.
- The timetable PDF holds the logo at 466 px.
- Look at each photo before writing its alt text; do not rely on the file name.
- Six more photos come from the club presentations (`pdfimages -all`), converted to WebP.
