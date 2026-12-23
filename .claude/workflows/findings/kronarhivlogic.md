# kronarhivlogic

Source: https://kronarhivlogic.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre Noi | `/despre-noi` |
| Servicii | `/servicii`, one section for each of the ten operations, in the same order |
| Contact | `/contact`; the message form is a link to the company's own page |

The original menu has no groups, so there are no dropdowns.

## Placeholders

- Address, opening hours, full company name and tax code (`/contact`; the address also in the footer).

## Questions for the company

- What are the address, the opening hours and the company details to show?
- In which area do you work?
- Do you also keep clients' archives in a storage building of your own?
- How should electronic archiving be described (`/servicii#arhivare-electronica`)?
- Which laws and articles should be listed today (`/servicii#baza-legala`, now headed "Baza legală în 2013")?
- How many years of experience and how many finished works should `/despre-noi` give today? The figures there are headed "Echipa în 2013".
- Whom does each of the two phone numbers reach?

## Choices to confirm with the company

- Storage of clients' archives is not offered as a service; the pages speak of fitting out the client's own archive room.
- The front page groups the services by what a visitor has to solve; the answers use the descriptions from the services page.
- Statements about cost are left out.

## Pictures

- The logo is traced from the published picture: `public/logo.svg`, `logo-white.svg`, and the books alone in `favicon.svg`.
- Three photos are linked from the company's website, never wider than their own size (960 px and 276 px).
- The shelf on the first screen is plain HTML and CSS: one spine per service, read from `content/pages/servicii.json`. Its colours are those of the three books in the logo.

## For the next site

- When the photos are small, a drawing made of real links gives a sharp first screen that is also the index of the services.
- Vertical text (`writing-mode: vertical-rl`) works for up to about 35 characters at 23rem height. Below 640 px the same list becomes horizontal rows.
