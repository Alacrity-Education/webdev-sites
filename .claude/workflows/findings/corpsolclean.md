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

The original menu is flat; order and labels are kept. Its German, Hungarian and English versions show the same Romanian text, so there is one language here.

## Open placeholders

- Street address, opening hours, tax code and trade register number.
- What each service includes, and the area the team travels to.
- Photos of the team, equipment and work; the original has none.
- Current certificates: number, issuer, validity.
- Year of the areas (30.000 mp and 10.000 mp), and clients that may be named.
- What each partner does with the firm; their logos.
- Open jobs and working conditions.
- The original logo file: the half-oval beside the name is our simplified drawing.

## Notes

- `robots.txt` leaves the pages open but closes `/images/` and `/templates/`, where every picture is. No picture is fetched or linked: all drawings are ours.
- The pages carry no dates. The areas, partners and certificates carry "în jurul anului 2011", the year in the footer.
- Certificate names are written as on the source page. "Companie tânără" is left out, because the text has no date.
- The trade note mentions pest control; the firm lists none, so the site has none.
- The texts are the firm's own, shortened, with diacritics added. The two groups of services are ours; the order is the firm's.
- The logo picture says "Corporate solutions for cleaning", the page header "Corporate solution for cleaning". Neither is used.
- `public/fatada.svg`: a facade where the clean part is the half-oval of the logo. `public/servicii.svg`: one symbol per service, used with `<use href>`.
- Code started from the `ecofresh` branch. New blocks: `Services`, `Figures`, `Names`, `Contact`.
- Seven short labels, a phone button and a short name fit in one bar from 1140 px.

## Questions for the company

- From which year are the areas maintained (30,000 and 10,000 square metres) and the list of partners? The source pages were read on 23 December 2026.
- Which certificates are in force? The names on the source page are ISO 9001/2008, ISO 14001/2005 and OHSAS 18001.
- The areas, partners and certificates are dated around 2011 (year in the footer of the source pages). What are the figures today?
