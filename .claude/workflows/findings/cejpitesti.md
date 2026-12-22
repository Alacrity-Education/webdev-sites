# CEJ Pitești (cejpitesti.ro)

Sources read on 22 December 2026: all pages of cejpitesti.ro (`robots.txt` answers 404, so nothing is refused; no text forbids reuse). Sister of `cejmures`. Romanian only.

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

Licitații leads to www.unejr.ro, the Union's register of sales: the official target, registruexecutari.ro, showed only "SITE IN CONSTRUCTIE" on 22 December 2026. Complaints are at `/contact#reclamatii`, decisions at `/examen#hotarari`: placeholders, because the Chamber publishes nothing on them.

## Choices between sources

- The bailiff list has no date. Its newest mention is order 432/C of 20 March 2023. Every list has a notice and a link to the national register, which differed for five names on 22 December 2026 (one suspended there, four not found under the same name). Both executori.ro links and unejr.ro opened correctly that day.
- 44 names: 34 without a mention, 6 ended, 4 suspended. Ended and suspended ones come last, without contact details.
- Where the county table and the court page differ, the fuller entry is used. Radu Marius: both street numbers are shown.
- The leadership list still has a member whose function ended in 2021. This is noted on the page.
- Titești (Vâlcea, Brezoi court) and Țițești (Argeș, Câmpulung court) are two communes. The official pages write both without diacritics.
- Bălcești is shown as a town; the official page lists it with the communes.
- Personal names keep the spelling of the official tables, also without diacritics.

## Open placeholders

The 2015 exam document is linked on the official page, but its address answers 404. Office hours; complaint procedure; decisions; current exam notices and the 2015 document; current leadership and mandates; date of the bailiff list.

## Not checked

just.ro refuses ClaudeBot, so the original link was kept and not opened.

## For the next site

- In OpenStreetMap, Romanian communes and towns are `admin_level=8`, counties 4. Match names within the county: many repeat across counties.
- Taking a model over: run `git rm -r src content public docs` first, because `git checkout <branch> -- <folder>` does not delete.
- Labels wider than their district on a map go beside it, in the background's opposite colour.
- `contrast.mjs` reports text on SVG shapes as 1.00: it compares with the page background.
- Map labels here are at their size limit on phones: larger ones run into the next district. The search field and the court list give the same choice as text.
