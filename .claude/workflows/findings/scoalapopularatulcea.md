# scoalapopularatulcea

Școala Populară de Arte Tulcea, a department of Centrul Cultural „Jean Bart” Tulcea. Sources read on
22 December 2026: https://scoalapopularatulcea.ro/ and https://teatruljeanbart.ro/ (contact page, poetry contest).
`robots.txt` on both allows everything except `/wp-admin/`. Romanian only.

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

## Placeholders on the pages

- Fees for 2026–2027 and the enrolment fee. The page shows 2025–2026, the latest published, and says so.
- Enrolment period, where and when the form is handed in, date of the practical test.
- Day and hour of each course; minimum age for the piano course (suspended).
- School e-mail, opening hours of the school and of the secretariat, name of the coordinator, history 1978–2010.
- Next event of the school.
- The logo: the 2026 enrolment poster carries a small drawing (treble clef and palette). Nothing says it is the school's logo, so ask before using it.
- Photos for canto, orgă / acordeon, chitară, pian and dansuri populare: only photos without recognisable pupils are used.

## Where official pages differ

- Name: "Școala Populară de Arte Tulcea" (site title, 2026 poster), "de Arte și Meserii" (texts, form), "de Artă" (contact). The first is used.
- Fees 2025–2026 include chitară, pian and dansuri populare, which are now marked as suspended. Shown as suspended.
- Phone: the contact page gives 0240 514 675 for the school; the 2026 poster gives 0240 519 329, the theatre's office. Both are shown with their place.
  Both also list a mobile number for the school; it is left out, and the school can decide whether to show it.
- Hotărârea nr. 31 is tied here to the change of 2010, as the sentence on the official page reads, not to the founding in 1978.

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
