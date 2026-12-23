# artimed (Policlinica Artimed, Oradea)

Official website: https://artimed.ro/ (read 23 December 2026, Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Siguranța în transporturi (its home page) | the home page and `/siguranta-in-transporturi` |
| Siguranța în transporturi: Legislație, Orar | `/siguranta-in-transporturi/legislatie`, `/siguranta-in-transporturi/orar` |
| Siguranța în transporturi: Aviz | `/siguranta-in-transporturi#aviz-transport`, with a link to the scanned document |
| Medicina muncii | `/medicina-muncii` |
| Servicii | `/servicii` |
| Certificate/Avize | `/certificate-si-avize`, with a link to the scanned documents |
| Secretariat | `/secretariat` |
| Orar | `/orar` |
| Noutăți | its services are in `/servicii` (`#permis-auto`, `#paza`), its address and booking lines in `/contact` |
| Contact | `/contact` |
| Harta site | the footer repeats the whole menu |

## Questions for the clinic

- Which hours apply now to each commission (driving licence, transport safety), and is there an afternoon schedule on some days?
- Do "zilnic" hours include Saturday?
- Which certificate of approval is in force now, and until when?
- Which regulations should the legislation pages name now?
- Prices? (marked "De completat" on `/servicii`)
- Is there a logo, and are there photos of the clinic?

## Choices to check

- No logo or photo is used: the name is set in type and the vehicles on the first screen are our own drawing. Lorry, taxi and tram stand for the drivers named on the Servicii page and for categories C, D and E.
- Colours (petrol, road yellow) are ours.
- Departments are shown without names of people.
- The request form is linked, not copied: a Word file on the clinic's website.
- The government decision on workers' health surveillance is named without its number, with its place in Monitorul Oficial.

## For the next site

- `src/blocks/Day.tsx` with `content/globals/hours.json` draws services as bars on one day (8 to 18). It suits a clinic where each service has its own hours and all working days are alike. The hours stand in one file, so no page can differ.
- `src/data/site.ts` here stops the build on a link to a page or section that does not exist.
- The menu is a bar from 1360 px: seven items, the name and the phone button do not fit below that.
- The font Overpass sits high in its line; buttons and menu items carry `.1875rem` more padding above.
- `/images/`, `/media/` and `/templates/` are excluded in the official `robots.txt`, so nothing from there is requested or linked.
