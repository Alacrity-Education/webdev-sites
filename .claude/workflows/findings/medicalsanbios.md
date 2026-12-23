# medicalsanbios (Medical San Bios, laboratory in Buzău)

Official website: https://medicalsanbios.ro/ (read 22 December 2026, Romanian only).
Sister of `bioanaliza`: same base, own first screen, home page, contact page and footer.

## Original menu and where each item went

The original menu is flat, so this one is too.

| Original | Here |
| --- | --- |
| Home | `/` |
| Servicii Medicale (a PDF) | `/servicii-medicale`: what the document holds, with a link to it |
| Servicii | `/analize`, labelled "Lista analizelor" after the original page title |
| Chestionar | `/chestionar`: what it asks; it is filled in on the official site |
| Contact | `/contact` |
| Side column: Rezultate online | the highlighted button and a section of the front page; both open the laboratory's own service |
| Side column: Acreditări, Program de recoltare | front page and footer of every page |
| Side column: Program de lucru | `/contact` |

## Questions for the laboratory

- What are the working hours: 7:30–12:30 and 13:00–16:30, or 7:30–11:30 and 12:00–16:00? The page first gives the hours common to both.
- Which address should the site show? It shows Str. Bicaz nr. 11.
- Under which conditions are the 16 tests with an asterisk done?
- Which microbiology tests are done?
- What are the prices, the preparation for sampling and the time until results, and where do the user name and password come from?
- Which tests are covered by the health insurance house, and which papers are needed?
- Can the laboratory send photographs?

## Choices

- Accreditation: the site says "Laborator acreditat RENAR, nr. LM 159" and links to the entry in the public register (opened on 23 December 2026, status "Acreditat"). Standard and validity are left to the register.

- 16 tests carry an asterisk and a request to ask by phone.
- "Bilirubina totala" and "Bilirubina directa" are listed as two tests.
- The PDF is a national annex with settled tariffs. The tariffs are not copied: they are not the laboratory's prices.
- The logo (185 px) was redrawn as SVG. The microscope of the first screen is the one in the logo.

## For the next site

- Laboratories publish hours for taking samples and hours for the building. "Open now" beside the first would be wrong at noon, so `openStatus` in `src/hours/dates.ts` speaks of taking samples only.
- A no-break space in `contact.phone` in `lab.json` keeps the number on one line everywhere.
- A curved shape sized in percent flattens on wide screens and cut the drawing at 1920 px; its horizontal radius needs an upper limit.
- With a logo, a name, a phone icon and the menu button in one row, measure the bar from 320 to 420 px in small steps: 361 to 390 px ran past the edge while 320 passed.
- Between 1200 and 1360 px the phone number becomes an icon, so the five menu items stay visible on small laptops.
- The search knows a few everyday names (`ALSO` in `src/utilities/text.ts`); each one must point to a test that is in the list.
- A total on the home page that includes entries to be confirmed needs the same note as the list itself.
