# munorcrismedica

Official website: https://munorcrismedica.ro/ (read 23 December 2026, Romanian only, no terms page or copyright notice, undated).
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

## Open placeholders

- List of tests, prices, preparation for sampling, how results are given, RENAR certificate with number and date.
- Consultation fees, occupational medicine services, services covered by the health insurance house.
- General opening hours, company registration data.
- Specialty of Dr. Bobe Stefan; days of Dr. Stanciu and Dr. Bobe; hours of Dr. Costas.
- Portraits of Dr. Stroe, Dr. Bobe, Dr. Mateizel and Mihai Mirela: a plain cross stands in their place.
- Diacritics in names: kept as the clinic writes them.

## Choices to check

- Hours, staff and the RENAR accreditation are undated, so every page with hours asks visitors to phone first and the laboratory section tells them to ask for the current certificate.
- Dr. Ion Mihaita: third name "Emanoil" (booking page, photo caption) or "Emilian" (Despre noi). "Emanoil" is used.
- Dr. Grigore: "medic primar laborator" (Despre noi) or "medic de laborator" (Medici). Mihai Mirela: "biochimist" or "biochimist principal". The fuller title is used in both cases.
- The hospital is "Witing" in the text and "Witting" on the clinic's map. "Spitalul Witting" is used; the street stays "Witing".
- Captions of two devices, chemiluminescence and coagulometer, may be swapped, so both are named in the text without their photos.
- The mark in the header is redrawn from the banner; the name beside it is live text, not the script lettering.
- The booking form was not submitted.

## For the next site

- No photo here is wider than 600 px. A title across the page with the photo joined to a flat list of services below fills the first screen without stretching it.
- `content/globals/people.json` holds names, roles, portraits and hours once; the home page, the table, Despre noi and Medici all read from it, so they cannot disagree.
- `Schedule` in `src/blocks/Staff.tsx`: a table by weekday that becomes a list with days grouped ("luni, miercuri 8:00–13:00") on phones.
- `joined()` in `src/components/Md.tsx` keeps "luni–vineri" together and a day on the line of its hours; without it phones broke the range in two.
