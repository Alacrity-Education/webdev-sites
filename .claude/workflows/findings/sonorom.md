# sonorom

Official website: http://sonorom.ro/ (Romanian only, no robots.txt, a plain copyright line in the footer, no terms page).
Hearing aids (Widex), accessories, repairs and Interacoustics audiology equipment; ten own points of work and five collaborators.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Despre Noi | `/despre-noi` |
| SERA | `/sera`; the film opens on the official site |
| Aparate Auditive: Dream, Mind, Clear, Menu, Super, Vital | `/aparate-auditive` and one page each, same order |
| (front page only) Retroauriculare, Intraauriculare | first in the "Aparate auditive" group, under "După tip" |
| Echipamente Audiologie: Audiometre, Impedansmetre, ABR - OAE, VNG | `/echipamente-audiologie` and one page each |
| Third-level item leading to the vestibular course | `/echipamente-audiologie/curs-vestibular`, last in the equipment group |
| Product pages (AC 40, AD 629, AS 608, AD 226, AA222, Titan, MT10, AT235, Eclipse, TEOAE/DPOAE) | sections with an `id` on their category page |
| Servicii | `/servicii` |
| Contact | `/contact`, the one highlighted button |
| Facebook icon | footer |

## Open placeholders

- Names of specialists, photographs of the points of work, company registration data (`/despre-noi`).
- Written description, data sheet and brochure for SERA (`/sera`).
- Data sheets for VN 415, VF 405 and VO 425 (`/echipamente-audiologie/vng`).
- Date, place, fee, lecturers and enrolment for the vestibular course.
- Prices: the pages ask people to phone.

## Choices to check

- "Din 1997" is used instead of a number of years, so it stays right.
- Two e-mail addresses: the general one in the header and footer, `secretariat@` for București, both as published.
- Are the contacts and opening hours current? Pages ask people to phone first, and there is no "open now" label.
- Statements about hearing stand in quotation marks, in the firm's words, dated "around 2015"; cards and first lines only name types and models.
- The statement about reimbursement for Vital has the same date and a request to confirm it at the centre.
- Model names come from the PDF sheets, created in October 2015.
- Time-limited offers and announcements are left out.
- The course programme is published in English; the Romanian here is our translation.
- Phone numbers are grouped by area code.
- Which web address does Audionet use, and which e-mail address Proaudiologica? Their phones and addresses are shown.
- The street in Iași is written Hatman Șendrea.

## For the next site

- `RomaniaMap.tsx` draws the country with one dot for each city from `content/globals/locations.json`. The outline is one 1.2 kB path (OpenStreetMap, `polygon_threshold=0.03` at Nominatim), so it can stay inline. Copy it for any firm with several towns.
- Enlarging the white logo's transparency channel 16 times and tracing it with `potrace -a 1.334 -O 4` gave a clean SVG for a white header.
- `Picture.tsx` shows originals under 400 px at their own size; enlarging or cropping them looked worse.
- Atkinson Hyperlegible has a slashed zero, which looks strange in phone numbers.
- One generator script wrote all pages from one list. The result is plain JSON, edited like on any other site.
