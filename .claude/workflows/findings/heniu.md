# heniu

Școala de șoferi HENIU, Bistrița. Romanian only. Official site: https://www.heniu.ro/
Read on 22 December 2026. `/robots.txt` allows everything.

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

- The pages say "vizite medicale gratuite" for learners; "analize medicale gratuite" appears only in the quoted list of arguments.
- Assigning the vehicles to B, C, CE and D is ours, by vehicle type, and `/categorii` says so.
- The vehicle list and the list of documents are dated on the pages.
- "Cea mai longevivă școală", "mii de cursanți" and the pass rate are the school's claims and are attributed to it.
- The vehicles are our own drawing (`src/heniu/Vehicle.tsx`), all at one scale. The official banner pictures are not used.

## Questions for the school

- What are the course prices per category, the exam fee and the licence fee? How many instalments?
- How many hours of theory and driving, what does the price include, what is the minimum age, when does the next course start and how does one enrol?
- Which vehicles are used now? What is the pass rate, with year and source? Who are the instructors?
- Can the school send photos of the classrooms, vehicles and instructors?
- Clinic: which hours, phone, booking and fees for others? Where is the psychological assessment done?
- What does the asterisk in the list of documents mean, and in which unit is the photo size 3,5 x 3,85?
- Which holiday hours apply?

## What to edit for what

- Address, phone, e-mail, hours: `src/utilities/siteMetadata.ts`. The phone also appears in button labels in `content/pages/`.
- Categories and vehicles: `content/categories/`. The list in `content/pages/pregatire.json` repeats them.

## For the next site

- Overpass sits high in its line: buttons and menu items need about 0.3rem more padding above than below.
- In zsh, `git show $B:src/...` fails, because `:s` is a modifier. Write `"${B}:src/..."`.
