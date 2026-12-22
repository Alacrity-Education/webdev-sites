# cmvladutiu: Centrul Medical Dr. Vlăduțiu, Mediaș

Official website: https://www.cmvladutiu.ro/ (read 22 December 2026, Romanian only). `robots.txt` allows everyone, no crawl delay. No terms page; the footer has a general copyright line.
Sister of `bioanaliza`: the header, footer, menu, contact and collection points come from there. The rest is this centre's own.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` (history, certificates, figures) and `/medici` |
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

- Nothing seen or read in those pictures is on the site: no document details, no doctors' titles or procedures, no partner names, no leaflet text.
- The front page has a neutral drawing (`src/components/Drawing.tsx`), the logo is the name in text, the site icon a plain cross.
- The pictures were opened while the first version was made, and that version is still in the branch history.
- If Alex approves, these can come back: the building, the logo, the doctors' cards, the documents, the partners.

## Open placeholders

- List of tests, prices, preparation rules, time until results.
- Days of the collection points, and the phone of Gura Câmpului (left blank in the official list; the clinic's number is shown, marked as such).
- Consultation days of each doctor; prices; which services need a referral.
- Contract, prices and papers for occupational medicine.

## Choices to check

- Names of the collection points: the official page gives the names (Gura Câmpului, Vitrometan) and the addresses (1 Decembrie 23, Blajului 19) in separate lists. Its phone list has "P.R Gura Campului" and "P.R Str. Blajului" as different points, so Gura Câmpului is 1 Decembrie 23 and Vitrometan is Blajului 19. The contact page says this is how they were matched.
- Names of doctors are written as in the official list, without added diacritics. No titles: the page text gives none, except "Biol." and the fields of the psychologist.
- Phone: 0269 843 720, as on the pages. Appointments: no official text says how they are made; the site gives this number only.
- E-mail: the pages show cm.vladutiu@yahoo.com, but the link behind it goes to another address. The one shown is used; ask the centre which is current.
- Radiology: the official list has four pages (`?comp-kvlag545_page=2` to `4`, 37 entries). All are on `/radiologie`, in our own groups, except "Morfologie fetală?", which has a question mark. "Coloana vertebrală completă" is printed with "mai puțin coloana verticală", a slip whose meaning is unclear, so the exception is left out. "Protecție specială" is read as "proiecție".
- No other list on the official site is paged (checked in the HTML of the home, "Despre noi", "Servicii" and "Ambulatoriu" pages).
- The 2024 figures (28.000 tests, 75.000 patients) are only on `/despre-noi`, with their source. The official "33 de ani de experiență" is written as "din 1992".

## Where things are

`content/globals/doctors.json` holds the doctors by specialty, used by the blocks `doctors` and `specialties`. The menu is a bar from 1100 px.
