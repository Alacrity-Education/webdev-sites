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

## Placeholders

- Number of seats, wheelchair access, parking.
- Stage size and equipment of Sala Studio.
- Ticket office hours during holidays; full price list and reductions.
- Age and duration of „Regele Cerb” and „Iubește și fă ce vrei”; age of „Ultima oră”.
- Presentation text of „Minunea lui Moș Nicolae”.
- Dates and themes of the 2027 festivals.
- Budget, terms, privacy and cookie policies, „Transparența decizională”, „Programe și strategii”.
- Photos of 14 team members (their initials are shown), role of Lia Deaconu and Alexandru Iordache.

## Choices between official pages

- Studio festival 2026: 29th edition. The 2025 activity report calls 2025 the 28th.
- Revue section: founded 1 November 1957 (history page), not 1958 (orchestra page).
- Summer garden: two opening dates on the history page, so it is left out.
- „Magazinul de jucării”: premiere 14 April 2026 (its own page); the festival page has a premiere on 14 May 2026. The show's page here gives both.
- „Mă numesc Ioana Darc”, „Playlist”, „Scenă de familie”: premiere dates from their own pages; the activity report has 16.01, 12.10 and 12.12.2025.
- „Iubește și fă ce vrei” and „Portretul Doamnei T.”: set designer Cristina Ciucu, as on the posters and the team page.
- „Minunea lui Moș Nicolae”: title from the poster and its own page; the repertoire page says Moș Crăciun.
- „Iubește și fă ce vrei”: "de la 26 lei", from its own page.
- Requests for public information: secretariat@ address, from the page about requests; `/contact` also names the other address.
- Refunds in case of force majeure: the rules say two things, shown as such on `/regulament`.
- „Frumoasă și cool”, 2025 festival: 30 November, from the festival catalogue.
- Ballet names differ between show casts and the team page. Each page is copied as published.
- „Zâmbete la Grădină”: the sentence with 11 June is left out, because the page gives no year.
- „Absolventul” (2024 festival): the festival page now lists a performance on 26 January 2025, after the festival, so its date is marked as not published.
- Map: the link opens the theatre's building in OpenStreetMap (same name and address). The map on the contact page is centred about 100 m to the west.
- One role in „Frumoasă și cool” is left out, because it may be played by a minor.
- Facebook and Instagram names come from the posters; the website does not link them.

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
office shows "call first" instead of "open now", because no holiday hours are published.

## Goes out of date

- The programme covers January and February 2027. The theatre was adding February dates on the day it was read: read its front page again before a presentation.
- `/informatii-publice` links the newest documents of 22 December 2026.

## Useful for the next site

- The website had no logo file. It was on older posters and on the letterhead of the activity report; the shield here is traced from a poster.
- Activity reports settle edition numbers and give yearly figures.
- Festival leaflets (images) list author, director and theatre, which the page does not.
- Pages of guest shows give author, director and company; the festival page lists only titles.
- Fetch at most one page every 4 to 5 seconds: faster than that, some pages do not load.
- `dates.ts` allows one interval a day. `Agency.tsx` handles two.
- Posters and portraits over 250–300 KB are changed copies in `public/images/`; all others are linked.
