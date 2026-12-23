# cmvladutiu: Centrul Medical Dr. Vlăduțiu, Mediaș

Official website: https://www.cmvladutiu.ro/ (read 22 December 2026, Romanian only). `robots.txt` allows everyone, no crawl delay.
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

## Questions for the centre

- List of tests, prices, preparation rules, time until results?
- Days of the collection points, and the phone of Gura Câmpului? The clinic's number is shown, marked as such.
- Consultation days of each doctor; prices; which services need a referral?
- Contract, prices and papers for occupational medicine?
- Is Gura Câmpului at 1 Decembrie 23 and Vitrometan at Blajului 19? The contact page says how they were matched.
- How are appointments made? The site gives 0269 843 720 only.
- Is cm.vladutiu@yahoo.com the current e-mail address? It is used.
- Is "Morfologie fetală" offered? What is excluded from "Coloana vertebrală completă"? Is it "protecție specială" or "proiecție specială"?

## Choices

- Names of doctors are written as in the official list, without added diacritics. Titles: only "Biol." and the fields of the psychologist.
- Radiology: the official list has four pages (`?comp-kvlag545_page=2` to `4`, 37 entries). All are on `/radiologie`, in our own groups.
- No other list on the official site is paged (checked in the HTML of the home, "Despre noi", "Servicii" and "Ambulatoriu" pages).
- The 2024 figures (28.000 tests, 75.000 patients) are only on `/despre-noi`, with their source. The official "33 de ani de experiență" is written as "din 1992".

## Where things are

`content/globals/doctors.json` holds the doctors by specialty, used by the blocks `doctors` and `specialties`. The menu is a bar from 1100 px.
