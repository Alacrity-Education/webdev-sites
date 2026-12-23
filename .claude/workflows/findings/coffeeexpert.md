# coffeeexpert

Redesign prototype for Coffee Expert SRL, București: Lavazza coffee and espresso machines for offices, cafés and homes.
Source: https://coffee-expert.ro/ (about 80 pages, read on 23 December 2026; no robots.txt, no terms page). Romanian only.

## Original menu and where each item went

| Original item | Here |
| --- | --- |
| Home icon | `/`, through the logo |
| Pentru ACASĂ | `/pentru-acasa`, with the two machines in `/espresoare/` |
| Pentru OFFICE | group "Pentru office": `/pentru-office`, three machine types and three coffee types |
| Pentru HORECA | group "Pentru HoReCa": `/pentru-horeca`, two machine types, two bean ranges |
| Side list "Portofoliu produse" | group "Portofoliu produse": Demmers Teehaus, Eraclea, Althaus, 1883 in `/produse/` |
| Servicii | `/servicii`, with the loan terms at `#comodat` |
| Contact (highlighted) | `/contact`, highlighted button |
| Despre noi page | `/despre-noi`, in the footer |
| Politica utilizare cookies, Politica de confidențialitate | footer links to the official pages |

The original bar is flat, but the two hub pages lead to groups of product pages; those groups became the dropdowns.
The automatic machines appear in both hubs, so they have one page, `/espresoare/automate`, which says where each is offered.
The coffees have no page each: the text of every item is on the page of its range.

## Decisions

- Main task on the home page: choose a machine by the number of coffees a day. The figures are the published "in comodat: de la N cafele". Lavazza Firma has them per month; they are not converted.
- Orders open the phone or an e-mail that already names the product. The official contact form is linked.
- The first screens show machines of the range on white, no places. All photos are linked; only the icon and the share picture are ours. Colours from the logo (blue, brown); motif: the steam over the "o".
- The package price and the opening hours stand beside a request to phone first.

## Technical notes

- Data: `content/machines` (22), `content/machine-groups` (5), `content/ranges` (8), drawn by `MachinePage`, `GroupPage`, `RangePage`.
- `src/utilities/cups.ts` writes the Romanian plural ("15 cafele", "25 de cafele", "105 cafele").
- `SiteMenu` marks an item by exact address here, plus `pages`, filled in `src/Header/Component.tsx` from each machine's `where`:
  by prefix, `/espresoare` in one group also marked machines that belong only to another group.
- `cards` sets its columns from the number of items (`data-n`), so three cards fill the row.

## Placeholder

- Price and content of the coffee subscriptions for offices (`/pentru-office`).

## Questions for the company

- Is the HOME package still 100 lei a month, VAT included, with the same contents?
- What do the subscriptions for Lavazza Blue capsules, Lavazza Firma capsules and beans include, and at what price?
- Are the minimum consumptions for loaned machines current, and what else does the loan contract ask for?
- In which towns do you deliver directly, and in which by courier?
- How is Lavazza Gold Selection beans packed now?
- Which opening hours and which service hours apply?
- Please confirm the model name Kaffit X580.
- Which certification marks do the coffees carry now?
- Is there an online shop that the site should link to?
