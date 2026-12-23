# soprexinternational

Prototype for SOPREX INTERNATIONAL SRL, maker of electrical switchboards, Chiajna (Ilfov) and București.
Source: https://soprex-international.ro/ (read 23 December 2026).

## Original menu and where it went

Two menus: a top bar with five items and a side list of products. Here they are one bar, with the side list as a dropdown.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Lucrări de referință | `/lucrari-de-referinta` |
| Certificări | `/certificari` |
| Contact | `/contact` |
| Produsele noastre (side list) | dropdown "Produsele noastre", first link `/produsele-noastre` |
| Tablouri electrice de distribuție: Prisma G+, Prisma P+, Prisma Pack, cofret cu contrapanou, cofrete cu prize, baterii de compensare | group in the dropdown, each a section of `/produsele-noastre` |
| Tablouri automatizări și control industrial | `/produsele-noastre#automatizari` |
| Photo galleries linked from the list of works | sections of `/lucrari-de-referinta`, linked from the same names in the list |

The gallery of Forum 3 holds a picture of the building only, so the name stays in the list without a link.

## Which source was used

- Nominal currents, supply schemes, motor control center and the size table: the page "Produsele noastre".
- Founding year, service and equipment makers: the page "Despre noi".
- Addresses, telephones, both fax numbers and company data: the page "Contact".
- Certificate numbers and dates: read from the two scans on the page "Certificări". They are shown with their dates, under the heading "Certificate din 2010".
- Works are listed without years; visitors are asked to phone for the year.

## Open placeholders

- Opening hours (`/contact`).
- Certificates valid today (`/certificari`).

## Questions for the firm

- Which certificates and accreditations are in force, with number and date?
- What are the opening hours in Chiajna, and can visitors come without an appointment?
- What should a customer send for an offer, and how soon is the answer given?
- In which years were the works carried out, and which of them should be shown first?
- Which enclosure systems and sizes are offered now? In which unit are the sizes?
- Is "Retail Acardia Militari" the right spelling?
- Which telephone and fax numbers are in use?
- Are there larger originals of the photographs?

## Notes for the next site

- The photographs are small (about 204 x 152 px) and have a frame inside the file. They stay linked: `crop` in `content/media/*.json`
  gives the part to show, and `src/components/Picture.tsx` places the picture behind a frame of that shape. No copies in git.
- The frames were found by a script that looks for long green lines, so every crop has its own numbers.
- Small photographs look sharp in rows of one height (`PhotoRow`), close to their own size, better than in large cards.
- The first screen is a drawing in HTML and CSS: the published enclosure heights, to scale, each in the shape of the company's mark.
  The heights are in `content/pages/home.json`.
- The logo is redrawn as paths: the shapes measured on the published picture, the letters set in the nearest free typefaces.
- Share picture: `public/og.jpg` (1200 x 630), a capture of the first screen.
