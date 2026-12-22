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

"Tehnici fotografice istorice" (post of 19 April 2021) is left out: no date or description was found.

## Open placeholders

- upcoming events (none announced on 22 December 2026)
- public opening hours of the building and the secretariat; the page cites the staff hours and building access of the 2019 internal regulation, to be confirmed
- how to join a circle: steps, period, timetable, fees, who may join
- coordinators of Cenaclub, Cenaclul Pavel Dan, NAVA C2 and E-stage
- a photo of the building's facade
- hall hire: rooms, capacity, equipment, prices, procedure, contact person

## Choices

- Team: taken from Despre noi, the newer page; an older team page names another chief accountant.
- The posts of 2020 to 2024 often have no text. Their dates, hours and places come from the posters.
- The year of the first aid workshop (2024) and of Decenii de cultură (2022) comes from the date of the post.
- Counts of members, performances and prizes come from circle pages of 2021 and are dated on the page.
- The list of hire request details is our proposal and is labelled so.
- Room names on the hire page come from event posts; whether they can be hired is not confirmed.
- Document labels: diacritics and small typing slips corrected, and the month and year added to the salary tables.
- Two posters are converted copies in `public/images/`, because the originals are about 1 MB. The logo is redrawn as SVG from the published PNG. All other pictures are linked.
- The facade photo of the official site carries a street-map capture date, so it is probably not the institution's own. It is not used; a facade photo is needed.
- The website of Doina Timișului refuses Claude in robots.txt: it is linked and was not read.

- Arts Do is the only circle with its own published phone and e-mail; both are read from the poster of its official page.
- The Arts Do group photo with a reception desk was not taken in the hall of the building (whose floor is black and white squares), so it is no longer captioned as such.

## For the next site

- Started from `site/centrulculturalvrancea` (plain CSS, root layout in `src/app/`).
- New blocks: `facts` (label and value, with marked gaps), `documents` (years and search), `logos`, and `side` on `cards`.
- Do not caption a photo with a place unless the source names it or another photo confirms it.
- Look at the posters before calling an event undated.
- For screenshots, serve linked photos from a local cache with Playwright's `page.route`, so checking does not load the official server.
