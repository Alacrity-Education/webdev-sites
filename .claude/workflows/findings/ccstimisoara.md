# ccstimisoara

Casa de Cultură a Studenților Timișoara, official site https://ccs-tm.ro/. Facts read on 22 December 2026.

## Original menu and where each item went

The original menu is flat, with six items. Order and labels are kept.

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Despre noi | `/despre-noi`: history, milestones, student camps, team, partners |
| Evenimente | `/evenimente`: 19 dated entries, each linked to its official post |
| Cercuri artistice | group with `/cercuri-artistice` and one page for each of the 10 circles, in the four official categories |
| Informare publică | group with `/informare-publica`: all 111 documents in the 8 official categories, with a search box |
| Contact | `/contact`, the highlighted button |
| (new) Închirieri | `/inchirieri`: visitors look for it; only the legal basis is published |

"Tehnici fotografice istorice" (post of 19 April 2021) is left out.

## Questions for the house

- Upcoming events?
- Public opening hours of the building and the secretariat? The page cites the staff hours and building access of the 2019 internal regulation, to be confirmed.
- How to join a circle: steps, period, timetable, fees, who may join?
- Coordinators of Cenaclub, Cenaclul Pavel Dan, NAVA C2 and E-stage?
- Is there a photo of the building's facade?
- Hall hire: rooms, capacity, equipment, prices, procedure, contact person?

## Choices

- Team: taken from Despre noi.
- The dates, hours and places of the 2020 to 2024 events come from the posters.
- The year of the first aid workshop (2024) and of Decenii de cultură (2022) comes from the date of the post.
- Counts of members, performances and prizes come from circle pages and are dated on the page.
- The list of hire request details is our proposal and is labelled so.
- Room names on the hire page come from event posts; whether they can be hired is not confirmed.
- Document labels: diacritics, and the month and year added to the salary tables.
- Two posters are converted copies in `public/images/`, because the originals are about 1 MB. The logo is redrawn as SVG from the published PNG. All other pictures are linked.
- The facade photo of the official site is not used.
- The website of Doina Timișului refuses Claude in robots.txt: it is linked and was not read.

- Arts Do is the only circle with its own published phone and e-mail; both are read from the poster of its official page.
- The Arts Do group photo with a reception desk has no place in its caption.

## For the next site

- Started from `site/centrulculturalvrancea` (plain CSS, root layout in `src/app/`).
- New blocks: `facts` (label and value, with marked gaps), `documents` (years and search), `logos`, and `side` on `cards`.
- Do not caption a photo with a place unless the source names it or another photo confirms it.
- Look at the posters for the date of an event.
- For screenshots, serve linked photos from a local cache with Playwright's `page.route`, so checking does not load the official server.
