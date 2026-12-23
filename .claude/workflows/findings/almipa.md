# almipa

Source: https://almipa.ro/ (Romanian only: ten pages and one PDF; read on 23 December 2026). It has no robots.txt and no terms page.

## Menu

Same groups and order, with diacritics.

| Original | Here |
| --- | --- |
| HOME | `/` |
| DESPRE NOI | `/despre-noi`: aims, team, organisation chart, company data. The presentations of the team members are linked on the official page |
| MISIUNE | `/misiune`: full text; `#deseuri` links the waste reduction programme (PDF) |
| SERVICII | dropdown; its own page `/servicii` is the first link, "Toate serviciile" |
| SERVICII > GENERATOARE | `/generatoare` |
| SERVICII > TURBINE | `/turbine` |
| SERVICII > MOTOARE ELECTRICE 6kV | `/motoare-electrice-6kv`, with `#transformatoare` |
| SERVICII > SERVICE IN-SITE | `/service-in-site`: what the home, generator and motor pages say about work on site |
| CERTIFICARI | `/certificari` |
| CONTACT | the highlighted button, `/contact`. The message form is replaced by phone and e-mail links |

## Placeholders

- `/despre-noi`: names and roles of today's team.
- `/service-in-site`: other works, area covered, response time.
- `/certificari`: certificates in force.
- `/contact`: working hours.

## Questions for the firm

- Which people should the team section name, and with what experience?
- Which certificates are in force: standard, number, issuer, validity?
- What does the in-site service cover, where, and how fast?
- When can customers phone and bring equipment to the workshop?
- May photo captions name the power plant and the power of the machine?
- Are there larger originals of the photographs?
- Is "ø480" for bearings in millimetres?

## Choices

- 330 MW stands beside generators and beside spare parts for turbines, never beside turbines as a whole.
- The place where bearings are cast is not published, so it is not listed under the workshop.
- The certificate is shown with its dates in the heading. Its scope is quoted as the scope at that time, not as a list of services.
- "Business office", "Workshop" and "Head office" became "Birou", "Atelier" and "Sediu social". Map links search by address and say so.
- The organisation chart is redrawn as nested lists (`src/blocks/Organisation.tsx`), so it reads well on phones.

## For the next site

- Most original photographs are 480 x 360. A round crop of about 390 px inside a drawn ring gives a large first screen without enlarging them (`src/components/Stator.tsx`).
- The ring is a stator seen from its end: 48 slots in groups of four, three colours for the three phases. Pages without a photograph show part of it; the text column must end where the ring begins, so check 768 and 1024 px.
- The logo is traced with `potrace` from the published PNG and drawn in `currentColor`.
- The dark header needs `--sm-bg` as dark as the bar, and light `--sm-ink` and `--sm-brand`.
- The menu breakpoint is 1024 px: five short items and a button fit.
