# munorcrismedica

Source: https://munorcrismedica.ro/. Romanian only.
A practice with its own laboratory at one address in Bucharest, sector 1.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/`: services, hours in short, director and motto, how to get there |
| Despre noi | `/despre-noi`: reception (`#receptie`), laboratory (`#laborator`), one row per cabinet (`#medicina-de-familie`, `#medicina-muncii`, `#ginecologie`, `#ecografie`, `#ekg`) |
| Prezentarea clinicii (two slideshows) | `/prezentarea-clinicii`: "Aparatură" and "Personal" as two photo grids |
| Medici | `/medici`, grouped, with the hours of each person |
| Contact | `/contact`: address, landmarks, transport, building photo, the clinic's own map sketch |
| Programari online | `/programari` (header button): phone, link to the clinic's own form, hours as a table |

The original menu is flat, so this one is too, with the same order and labels.

## Questions for the firm

- List of tests, prices, preparation for sampling, how results are given?
- RENAR certificate in force: number and date?
- Consultation fees, occupational medicine services, services covered by the health insurance house?
- General opening hours and company registration data?
- Specialties, days and hours of the doctors shown with "se află la telefon"?
- Portraits for the four people shown with a cross?
- How should each name and title be written, diacritics included?
- Which photo shows the chemiluminescence device and which the coagulometer?

## Choices

- Hours and staff are shown with a request to phone first; the laboratory section asks for the certificate in force.
- Names are kept as the clinic writes them; the fuller title is used.
- "Spitalul Witting" follows the clinic's map, "strada Witing" its address.
- The mark in the header is redrawn from the banner; the name beside it is live text.
- The first screen has the services on the left and the photo on the right, so that it does not look like medclass.
- Gallery photos are shown at up to 300 px, with the title beside them.

## For the next site

- A title across the page with the photo joined to a flat list of services below fills the first screen with a photo of 600 px.
- `content/globals/people.json` holds names, roles, portraits and hours once; the home page, the table, Despre noi and Medici all read from it, so they cannot disagree.
- `Schedule` in `src/blocks/Staff.tsx`: a table by weekday that becomes a list with days grouped ("luni, miercuri 8:00–13:00") on phones.
- `joined()` in `src/components/Md.tsx` keeps "luni–vineri" together and a day on the line of its hours; without it phones broke the range in two.
