# teatruldavila: findings

Site: Teatrul „Alexandru Davila”, Pitești. Romanian only, 13 pages and 47 shows.
Source: https://www.teatruldavila.ro , read on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (also "Program spectacole") | Logo, and Program: `/program`, with filters for theatre, revue and children |
| Despre noi | Despre noi > `/despre` |
| Despre noi > Scurt istoric | `/istoric` |
| Despre noi > Echipa, with its sections and groups | Despre noi > Echipa: one page, `/echipa`, one anchor for each original page |
| Despre noi > Sala Mare, Sala Studio | `/sali#sala-mare`, `/sali#sala-studio` |
| Festivalul de Studio 2026 | `/festivalul-de-studio`; older editions link to the official pages |
| Festivalul Liviu Ciulei | `/festivalul-liviu-ciulei`: 2026, 2025 and 2024 |
| Repertoriu curent | `/repertoriu`, `/repertoriu/<slug>` |
| Contact | `/contact` |
| Footer: Conducere | `/echipa#conducerea` |
| Footer: Bilete, Regulament pentru public | Highlighted button "Bilete": `/bilete`; `/regulament` |
| Footer: public information, organisation, careers, reports, integrity | `/informatii-publice`, one section each, documents open on the official site |
| Newsletter, contact form | Links to the official site |

## Questions for the theatre

- What is the number of seats, and is there wheelchair access and parking?
- What are the stage size and equipment of Sala Studio?
- What are the ticket office hours during holidays, the full price list and the reductions?
- What are the age and duration of „Regele Cerb” and „Iubește și fă ce vrei”, and the age for „Ultima oră”?
- Can the theatre send the presentation text of „Minunea lui Moș Nicolae”?
- What are the dates and themes of the 2027 festivals?
- Can it send the budget, terms, privacy and cookie policies, „Transparența decizională” and „Programe și strategii”?
- Can it send photos of 14 team members (their initials are shown), and what are the roles of Lia Deaconu and Alexandru Iordache?
- In which year did the summer garden open?
- When was the premiere of „Magazinul de jucării”?
- What refund applies in case of force majeure?
- On which date was „Absolventul” played at the 2024 festival?

## Sources used

- Studio festival 2026: 29th edition.
- Revue section: founded 1 November 1957 (history page).
- „Magazinul de jucării”: the show's page gives 14 April 2026 (its own page) and 14 May 2026 (festival page).
- „Mă numesc Ioana Darc”, „Playlist”, „Scenă de familie”: premiere dates from their own pages.
- „Iubește și fă ce vrei” and „Portretul Doamnei T.”: set designer Cristina Ciucu, as on the posters and the team page.
- „Minunea lui Moș Nicolae”: title from the poster and its own page.
- „Iubește și fă ce vrei”: "de la 26 lei", from its own page.
- Requests for public information: secretariat@ address, from the page about requests; `/contact` also names the other address.
- Refunds in case of force majeure: `/regulament` shows the text of the rules.
- „Frumoasă și cool”, 2025 festival: 30 November, from the festival catalogue.
- „Zâmbete la Grădină”: the sentence with 11 June is not used.
- Map: the link opens the theatre's building in OpenStreetMap (same name and address).
- Roles that may be played by minors are not listed.
- Facebook and Instagram names come from the posters.

## How this branch is built

Plain React and one stylesheet; the template's blocks and CMS configuration are gone. `npx tsc --noEmit` gives 0 errors.

| To change | Edit |
| --- | --- |
| A show, or its dates | `content/shows/<slug>.json`; `sessions` are `{date, time, hall, price}`. `/program` and the home page are built from them |
| Menu, footer, phones | `src/site/nav.ts` |
| Ticket office hours | `src/site/Agency.tsx` |
| Festivals | `src/app/festivalul-*/page.tsx` |
| Team | `src/app/echipa/data.ts` |
| Colours | top of `src/app/globals.css`: red from the logo, yellow from the festival posters |

Past performances disappear in the browser, in Romanian time. From 24 December to 7 January the ticket
office shows "call first" instead of "open now", because the holiday hours are unknown.

## Dates to follow

- The programme covers January and February 2027. For more February dates, read the theatre's front page again.
- `/informatii-publice` links the newest documents of 22 December 2026.

## Useful for the next site

- The shield is traced from a poster; it is also on the letterhead of the activity report.
- Activity reports give edition numbers and yearly figures.
- Festival leaflets (images) list author, director and theatre.
- Pages of guest shows give author, director and company.
- Read the website at one page every 4 to 5 seconds.
- `dates.ts` allows one interval a day. `Agency.tsx` handles two.
- Posters and portraits over 250–300 KB are changed copies in `public/images/`; all others are linked.
