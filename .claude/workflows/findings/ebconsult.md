# ebconsult

European Business Consult S.R.L. (EBC), design office for civil and industrial buildings, water
supply and sewerage, roads and bridges, Bucharest. Source: `https://ebconsult.ro/`.

## Original menu and where each item went

| Original (RO / EN) | Here |
| --- | --- |
| despre / about us | `Despre` group: `/despre`, `/en/about` |
| despre > de ce EBC? / why EBC? | `/de-ce-ebc`, `/en/why-ebc` |
| despre > certificari / certifications | `/certificari`, `/en/certifications`; the scans are linked |
| viziune / vision | `/viziune`, `/en/vision` |
| servicii / services | `/servicii`, `/en/services` |
| proiecte / projects | `/proiecte`, `/en/projects`, and one page for each project that lists objectives |
| clienti / clients | `/clienti`, `/en/clients` |
| parteneri / partners | second section of the same page |
| contact | `/contact`, `/en/contact`; the message form is linked, the confidentiality agreement is on the page |
| home | the logo |
| motto on the first page | under the title of `Viziune` |
| search, tag links | left out: nine pages and one list of projects |

## Decisions

- Romanian and English, as in the original. The language switch leads to the same page, projects included.
- Each language keeps its own list of services and of design software.
- 27 projects in five groups. The groups are ours, the names, beneficiaries and values are the firm's.
  Six projects of the regional programme 2007-2013 have a title and a beneficiary only: they stand in the list without a page.
- Lists show the value of the whole investment, the general designer when it is another firm, and EBC's part where it is published.
- Lists show the programme with its years after the beneficiary (`PHARE CES 2004-2006`), when the project has one.
- `src/utilities/glue.ts` keeps street numbers on one line in links and titles.
- `fields` in `content/projects/` follows the objectives of each project. The page Servicii lists the projects by field.
- The certificates carry their dates of issue and expiry, in one sentence.
- First screen: the three squares of the logo on one line, with drawings of the three fields. They are in
  `src/components/FieldDrawing.tsx`: the ground line is at the same height in all three, so any two placed side by side join.
- The logo is redrawn as SVG from the published picture.
- The pictures in `public/images/` were taken out of two presentation files in another format, so they are copies. They
  are not enlarged. The captions describe what is seen and name no project.

## Placeholders

- Working hours (Contact).
- Certificates now in force (Certificări).

## Questions for the owner

- Which working hours apply, and is a visit possible without an appointment?
- Which certificates are valid now?
- What is the present stage of Tiago Mall Ploiești, Retail Park Magnolia, the residential building S+P+4+5,6R and the Salvamont base in Sinaia?
- Which other projects should be shown?
- Which project does each picture show?
- What is the total area of the halls in the Imobest park?
- Which services should both languages list?

## For the next site

- `container-type: inline-size` on a list item lets its own `::before` use `cqw`. A connecting line then keeps its height
  at every width; a percentage in `top` counts from the height of the item with its label.
- A line from the edge of the screen to the title reads as a dash on phones. It starts at 1280 px, where the margin is wide enough.
- Pictures embedded in presentation files can be extracted with a short script when they are plain JPEG tags.
