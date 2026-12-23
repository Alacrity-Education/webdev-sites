# pitabaza

Redesign prototype for S.C. PIT Abaza S.R.L., cleaning and pest control firm in Bacău county. Source: https://pitabaza.ro/ (five pages, Romanian).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre | `/despre` |
| Avantaje Certificari | `/avantaje-certificari` |
| Servicii | `/servicii`, one section per service |
| Contact | `/contact` |
| "Serviciile noastre" (list beside the text) | the four rows on `/`, each leading to its section on `/servicii` |
| site map | left out: it repeats the five pages, which are in the footer |

The original menu is flat; order and labels are kept, with diacritics. There is one language.

## Placeholders on the pages

- `/despre`: photos of the team, machines and work; clients that may be named.
- `/avantaje-certificari`: certificates in force (number, issuer, validity); authorisations for disinfection, insect and rodent control.
- `/servicii`: which construction machines are rented and on what terms; how insect and rodent control is carried out.
- `/contact`: street address, opening hours, tax code and trade register number.

## Questions for the firm

- Which phone numbers and e-mail address should be shown?
- Which certificates and authorisations should be shown?
- Which counties should the map show?
- Is there a vector file of the logo?

## Notes

- The texts are the firm's own, shortened. The 14 cleaning operations are complete; the four groups are ours.
- Staff, products, certificates and clients carry the year 2009 and a request for the current documents.
- `public/sigla.svg`: the initials and name of the logo, redrawn with Z003 (close to the original letters) and DejaVu Sans Bold outlines. The cleaner beside them is left out; the machine in the home picture stands for him.
- `public/pardoseala.svg`: a tiled floor in true perspective, computed by a script: the cleaned path is the same tiles in other colours behind a clip path (16 KB). Its top 42% is empty, and the title stands there through a negative margin, so one file serves every width with `object-position`.
- `public/judete.svg`: Natural Earth 10m counties (public domain), simplified together with shapely's `coverage_simplify` so borders stay shared (16 KB).
- Code started from the `corpsolclean` branch. New blocks: `Rows`, `Coverage`, `Operations`, `Contact`.
- Five short items, a phone button and a small logo fit in one bar from 1024 px.
- The handle in `pardoseala.svg` reaches up to the buttons of the first screen. After changing the title, the lead or the buttons, look at 500, 600, 700, 900 and 1024 px.
