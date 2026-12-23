# highstreet (Highstreet, București)

Built on 23 December 2026 for https://www.highstreet.ro/ (Romanian only).

## Original menu and where each item went

The original menu is flat, so this one is flat too.

| Original item | Here |
| --- | --- |
| Home (contact details, "Despre Highstreet") | `/`, with the article as the section `#despre` |
| Cariere | `/cariere`, both posts |
| Contact | `/contact`, the highlighted button; the message form is linked, not copied |

## Open placeholders

- Opening hours, legal name and tax number: marked on `/contact`.
- Logo: the name is set in type. The green is provisional.
- Photos: none used. The first screen is our own drawing.

## Questions for the company

- What are the legal name, the tax number and the trade register number?
- Which opening hours apply?
- Are the address, both phone numbers and the fax number current?
- Are the two posts open now?
- Since which year has the company worked in street retail?
- Which logo and photos may be used?
- Should the site list spaces to let and for sale? With which details?
- Which towns outside București are served?

## Choices

- `robots.txt` keeps robots out of the image and template folders, so nothing from them was opened, copied or linked.
- `public/plan.svg` is the plan of an imaginary street: ground-floor units seen from above, one filled. The two boxes "Aveți un spațiu" and "Căutați un spațiu" repeat its walls.
- The careers page asks applicants to phone first.
- The map link is a search for the written address, and its label says so.

## For the next site

- Read `robots.txt` for single folders too, not only for a full refusal: a folder left out can hold every photo. A drawing then has to carry the first screen.
- Overpass has ș and ț, but its letters sit high in the line. Buttons and menu items need about 2 px more padding above than below.
- For a small site, `src/` on this branch is a short base without photos or dropdown data.
