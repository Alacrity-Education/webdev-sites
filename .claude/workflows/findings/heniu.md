# heniu

Școala de șoferi HENIU, Bistrița. Romanian only. Official site: https://www.heniu.ro/
Read on 22 December 2026. `/robots.txt` allows everything. No terms page; the footer has a copyright line only.

## Menu

The original is one page without a menu, so the menu here is flat and follows its headings.

| Original | New place |
| --- | --- |
| Banner "Școala de șoferi HENIU", "Despre noi" | `/despre-noi`, short version on the front page |
| Banner "Categorii" | `/categorii`, the road drawing on the front page |
| Banner "Pregătirea", "Condiții de pregătire" | `/pregatire` |
| "Acte necesare" | `/acte-necesare` |
| Banner "Analize medicale gratuite" | `/vizita-medicala` |
| "Argumente importante ca să alegeți ..." | `/despre-noi`, quoted as the school's own words |
| Footer | `/contact`, and the footer of every page |

## Choices

- The official heading says "analize medicale gratuite", the text "vizite medicale gratuite" for learners. The pages use the second; the first appears only in the quoted list of arguments.
- Vehicles are listed together officially. Assigning them to B, C, CE and D is ours, by vehicle type, and `/categorii` says so.
- The official page carries the year 2011; the vehicle list and the list of documents say so beside the date we read it.
- "Cea mai longevivă școală", "mii de cursanți" and the pass rate are the school's claims and are attributed to it.
- The official banner pictures carry text and do not show the school's own building, rooms or vehicles, so they are not used. The vehicles are our own drawing (`src/heniu/Vehicle.tsx`), all at one scale.

## Open placeholders

- Course prices per category, exam fee, licence fee; number of instalments.
- Hours of theory and driving, what the price includes, minimum age, next start date, enrolment steps.
- Current vehicles; pass rate with year and source; instructors' names.
- Photos of the classrooms, vehicles and instructors.
- Clinic: hours, phone, booking, fees for others. Where to get the psychological assessment.
- Meaning of the asterisk in the list of documents; photo size (published as 3,5 x 3,85, no unit).
- Holiday hours.

## What to edit for what

- Address, phone, e-mail, hours: `src/utilities/siteMetadata.ts`. The phone also appears in button labels in `content/pages/`.
- Categories and vehicles: `content/categories/`. The list in `content/pages/pregatire.json` repeats them.

## For the next site

- Overpass sits high in its line: buttons and menu items need about 0.3rem more padding above than below.
- In zsh, `git show $B:src/...` fails, because `:s` is a modifier. Write `"${B}:src/..."`.
