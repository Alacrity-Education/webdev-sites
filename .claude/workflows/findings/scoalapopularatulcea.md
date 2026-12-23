# scoalapopularatulcea

Școala Populară de Arte Tulcea, a department of Centrul Cultural „Jean Bart” Tulcea. Sources read on
22 December 2026: https://scoalapopularatulcea.ro/ and https://teatruljeanbart.ro/ (contact page, poetry contest).
`robots.txt` on both allows the public pages. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre ▸ Despre Noi | `/despre` (the original home page text) |
| Despre ▸ Contact | `/contact` |
| Discipline ▸ Cursuri ▸ Arte Vizuale: Pictură, Pictură Icoane pe lemn, Design Vestimentar | `/cursuri/pictura`, `/cursuri/icoane-pe-lemn`, `/cursuri/design-vestimentar` |
| Discipline ▸ Cursuri ▸ Arte Muzicale: Canto, Chitară, Orgă / Acordeon, Pian | `/cursuri/canto`, `/cursuri/chitara`, `/cursuri/orga-acordeon`, `/cursuri/pian` |
| Discipline ▸ Cursuri ▸ Artă Scenică: Dansuri Populare | `/cursuri/dansuri-populare` |
| Discipline ▸ Taxe | `/taxe` |
| Discipline ▸ Înscrieri | `/inscrieri`, also the highlighted button |
| Evenimente | `/evenimente` |
| Cercetarea Conservarea și Promovarea Culturii ▸ 8 items | `/cultura`, one section each: `#revista`, `#targuri`, `#poezie`, `#muzica-buna`, `#patrimoniu`, `#minoritati`, `#alte-activitati`, `#lansari` |

Added: "Toate cursurile" (`/cursuri`) and "Structura anului școlar" (`/inscrieri#an-scolar`).

## Questions for the school (placeholders on the pages)

- What are the fees for 2026–2027 and the enrolment fee? The page shows those of 2025–2026 with their year.
- What is the enrolment period, where and when is the form handed in, and when is the practical test?
- On which day and hour is each course, and what is the minimum age for the piano course?
- What are the school's e-mail, the opening hours of the school and of the secretariat, the name of the coordinator and the history 1978–2010?
- What is the next event of the school?
- Is the drawing on the 2026 enrolment poster (treble clef and palette) the school's logo, and may it be used?
- Can the school send photos for canto, orgă / acordeon, chitară, pian and dansuri populare without recognisable pupils?
- Which phone numbers should the school show?

## Sources used

- Name: "Școala Populară de Arte Tulcea", from the site title and the 2026 poster.
- Chitară, pian and dansuri populare are shown as suspended.
- Phone: 0240 514 675 for the school (contact page) and 0240 519 329, the theatre's office (2026 poster), each with its place.
- Hotărârea nr. 31 is tied here to the change of 2010, as the sentence on the official page reads.

## Images

- Linked: theatre, fashion workshop, empty painting room (`content/media/9`–`11`).
- Changed copies: painting class (cropped, smaller), school building (number plate blurred), icons and icon class
  (cropped, smaller), four works cropped so that no name label is in the picture. `source` in each record names the original.
- `public/og.jpg` was made from the hero.

## For the next site

- A Trezorerie IBAN can really end in XXXX. Check the control digits (mod 97 = 1) before calling it incomplete.
- Take the year of a magazine issue from its cover (nr. 8 is from 2015).
- `src/site/CourseList.tsx`: course rows with an age field that marks which courses fit. No photos needed, so courses without a usable photo do not look unfinished.
- `src/site/SchoolYear.tsx`: "holiday until, courses resume on" and the table, from `content/globals/school-year.json`, in Romanian time.
- An empty canvas on an easel (`Easel` in `src/site/ui.tsx`) is the logo, the 404 drawing and the frame for a missing photo.
- `overpass-api.de` answered 406, so there is no drawn map; the contact page links to the street on OpenStreetMap.
- On a phone the table headings become a label on every cell, so a heading must be true for each row ("Taxă anuală" above a monthly fee was not).
- Write an IBAN in groups of four, and put a `<wbr>` before the @ of a long e-mail address: both otherwise break in the middle at 375 px.
