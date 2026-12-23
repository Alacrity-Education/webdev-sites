# corpsolclean

Redesign prototype for Corpsol Clean SRL, cleaning company in Satu Mare. Source: https://corpsolclean.ro/ (seven pages, Romanian, read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre Noi (home page) | `/`: about, the ten services, the areas looked after |
| Servicii | `/servicii` |
| Parteneri | `/parteneri` |
| Referințe | `/referinte` |
| Angajări | `/angajari` |
| Certificate | `/certificate` |
| Contact | `/contact`: phones, e-mail, link to the firm's own form |

The original menu is flat; order and labels are kept. There is one language here.

## Questions on the pages still to be filled

- Street address, opening hours, tax code and trade register number?
- What does each service include, and which area does the team travel to?
- Photos of the team, equipment and work?
- Current certificates: number, issuer, validity?
- Year of the areas (30.000 mp and 10.000 mp), and which clients may be named?
- What does each partner do with the firm; their logos?
- Open jobs and working conditions?
- Is there an original logo file? The half-oval beside the name is our simplified drawing.

## Notes

- `robots.txt` leaves the pages open but closes `/images/` and `/templates/`, where every picture is. No picture is fetched or linked: all drawings are ours.
- The areas, partners and certificates carry "în jurul anului 2011".
- Certificate names are written as on the source page. "Companie tânără" is left out.
- The texts are the firm's own, shortened, with diacritics added. The two groups of services are ours; the order is the firm's.
- `public/fatada.svg`: a facade where the clean part is the half-oval of the logo. `public/servicii.svg`: one symbol per service, used with `<use href>`.
- Code started from the `ecofresh` branch. New blocks: `Services`, `Figures`, `Names`, `Contact`.
- Seven short labels, a phone button and a short name fit in one bar from 1140 px.

## Questions for the company

- From which year are the areas maintained (30,000 and 10,000 square metres) and the list of partners? What are the figures today?
- Which certificates are in force? The names on the source page are ISO 9001/2008, ISO 14001/2005 and OHSAS 18001.
- Does the firm offer pest control?
