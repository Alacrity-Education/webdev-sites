# CEJ Pitești (cejpitesti.ro)

Sources read on 22 December 2026: all pages of cejpitesti.ro. Sister of `cejmures`. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă (what a bailiff does) | `/` (logo); the list is Executori > `/ce-face-un-executor` |
| Competența (map, ten courts) | `/competenta` |
| Executori > Județul Argeș, Județul Vâlcea | Executori > `/executori`, `/executori/arges`, `/executori/valcea` |
| Conducerea | `/conducerea` |
| U.N.E.J., Licitații, Ministerul Justiției | Legături utile, external |
| Examen | `/examen` |
| Contact | `/contact` |

Licitații leads to www.unejr.ro, the Union's register of sales. Complaints are at `/contact#reclamatii`, decisions at `/examen#hotarari`: placeholders, to be filled in by the Chamber.

## Choices between sources

- Every list of bailiffs has a notice and a link to the national register.
- 44 names: 34 without a mention, 6 ended, 4 suspended. Ended and suspended ones come last, without contact details.
- Which street number is right for Radu Marius? Both are shown.
- Who is in the leadership now? The page carries a note on one member.
- Titești (Vâlcea, Brezoi court) and Țițești (Argeș, Câmpulung court) are two communes.
- Bălcești is shown as a town.
- Personal names keep the spelling of the official tables.

## Questions for the Chamber

Is the bailiff list current? Office hours; complaint procedure; decisions; current exam notices and the 2015 exam document; current leadership and mandates?

## Not checked

just.ro refuses ClaudeBot, so the original link was kept and not opened.

## For the next site

- In OpenStreetMap, Romanian communes and towns are `admin_level=8`, counties 4. Match names within the county: many repeat across counties.
- Taking a model over: run `git rm -r src content public docs` first, because `git checkout <branch> -- <folder>` does not delete.
- Labels wider than their district on a map go beside it, in the background's opposite colour.
- `contrast.mjs` reports text on SVG shapes as 1.00: it compares with the page background.
- Map labels here are at their size limit on phones: larger ones run into the next district. The search field and the court list give the same choice as text.
