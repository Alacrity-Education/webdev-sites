# cmvladutiu: Centrul Medical Dr. Vlăduțiu, Mediaș

Official website: https://www.cmvladutiu.ro/ (read 22 December 2026, Romanian only). `robots.txt` allows everyone, no crawl delay. No terms page; the footer has a general copyright line.
Sister of `bioanaliza`: the header, footer, menu, contact and collection points come from there. The rest is this centre's own.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` (history, certificates, partners, figures) and `/medici` |
| Servicii: Analize | `/analize` |
| Servicii: Ambulatoriu | `/ambulatoriu`; its "Examinari medicale" are `/medicina-muncii` |
| Servicii: Radiologie | `/radiologie` |
| Chestionar | link to the official form |
| Contact (section of the home page) | `/contact`, with appointments and the collection points |
| Rezultate Analize (highlighted button) | same button, same login page |
| Politica de confidențialitate | link in the footer |

The original has no dropdowns. The three service pages carry their own row of buttons; that row became the "Servicii" group.

## Photos and logo: a decision is needed

The photos and the logo are served by `static.wixstatic.com`, whose `robots.txt` answers 403. `AGENTS.md` leaves such cases to Alex, so no file from that host is linked or committed.

- The front page has our own drawing of the centre's building (`src/components/Drawing.tsx`) instead of a photo.
- The logo was redrawn by hand, with the name beside the symbol instead of around it.
- If linking is approved, the photo of the building is on the official "Despre noi" page, file `c4b757_646417b4631248038e5da90c6d420f70~mv2.jpg`. The doctor on the official home page appears to be a library picture, not a member of the team.

## Open placeholders

- List of tests, prices, preparation rules, time until results.
- Days of the collection points, and the phone of Gura Câmpului (left blank in the official list; the clinic's number is shown, marked as such).
- Consultation days of each doctor; prices; which services need a referral.
- Contract, prices and papers for occupational medicine.
- Certificates in force today. The published ones are shown with their dates.

## Choices to check

- Names of the collection points: the official page gives the names (Gura Câmpului, Vitrometan) and the addresses (1 Decembrie 23, Blajului 19) in separate lists. Its phone list has "P.R Gura Campului" and "P.R Str. Blajului" as different points, so Gura Câmpului is 1 Decembrie 23 and Vitrometan is Blajului 19. The contact page says this is how they were matched.
- Names of doctors are written as in the official list, without added diacritics. Titles come from the presentation cards; only the first ten cards were read. The urologist is "Tataru" in the list and "Tătar" on the card, so no title is shown for him.
- Phone: 0269 843 720, as on the pages. Some cards print 0268. The leaflet picture also has 0269 824 200, which is not used.
- "Morfologie fetală?" has a question mark in the official list; it is left out here.
- The 2024 figures (28.000 tests, 75.000 patients) are only on `/despre-noi`, with their source. The official "33 de ani de experiență" is written as "din 1992".

## Where things are

`content/globals/doctors.json` holds the doctors by specialty, used by the blocks `doctors` and `specialties`. The menu is a bar from 1100 px.
