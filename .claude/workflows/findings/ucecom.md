# UCECOM (ucecom.ro)

Sources read on 22 December 2026: ucecom.ro (its `robots.txt` answers 404, so nothing is refused; no terms page; footer "Copyright © Ucecom") and viatacm.ro (robots.txt allows all).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` (logo) |
| Organe de conducere | `/organe-de-conducere`; the council list (PDF) is also a page, `/consiliul-national` |
| Membri asociati (PDF) | `/membri`, searchable; the official PDF is linked |
| Gazeta Viata CM | `/gazeta-viata-cm`, with links to viatacm.ro |
| Forum privat | Membri asociați > Forum privat, external |
| Contact | `/contact` |
| Scurta prezentare | `/despre` |
| Prezentare sector CM | `/cooperatia-mestesugareasca` |
| Principii cooperatiste | `/principii` (typed out from a picture) |
| Structura organizatorica | `/structura` (redrawn from a picture) |
| Stiri / anunturi / evenimente, Mesaje | `/stiri` |
| Portofoliu: Constitutia, Juridic, Legislatie | Portofoliu > Juridic: the PDF, `/juridic`, `/legislatie` |
| Portofoliu: Financiar-Contabil | `/financiar-contabil`, `/ghiduri`, `/anuar`, `/formulare` under it |
| Portofoliu: Tehnico-Economic, Politici comerciale, Relatii institutionale, Programe | one page each, with their sub-menus as sections |
| Asocieri / parteneriate: Interne, Externe | `/parteneri#interne`, `/parteneri#externe`, under Despre UCECOM |

"Formare și servicii" is new in the menu: the facts were only in the yearbook and in a picture. "Informatii utile" has no content, so it has no link.

## Choices between sources

- Entities: yearbook 2026 (updated 28 October 2026) says 401 = 367 + 34. The structure chart says 397. Both are shown on `/structura`, with their sources; everywhere else 401.
- People: about 5,500 (yearbook and presentation). viatacm.ro says 6,500.
- Schools: the yearbook lists 11 units: a college, nine technological high schools and an adult centre in Brăila. The presentation says a college and ten high schools. The yearbook is used.
- Adults trained: 1,309 graduates in 2025/2026 (yearbook); the presentation says about 1,150 a year.
- Gazette e-mail: the one on viatacm.ro, not the older one in the yearbook.
- National Council substitutes: the list of May 2026 names 30, the Congress decision of 14 May 2026 sets 31. Both are on `/organe-de-conducere`. The same decision sets the size of the Comisia de cenzori (3 members, 1 substitute); the names are in its annex 5, which was not found.
- Members: the PDF of 10 September 2026 (78). An older page lists 82.

## Open placeholders

Office hours; membership fee and application form; members of the Comisia de cenzori; university admission terms; course list, dates and prices; the bulletin archive for 2021. News on the official home page has no date. One council member has no function in the official list.

## Left out on purpose

- Member e-mail addresses (they are in the linked PDF).
- Texts and photos of viatacm.ro: its terms reserve reproduction. Only titles, dates and links are used.
- The e-mail for institutional relations is printed incomplete in the source, so only the telephone is shown.

## For the next site

- File names may contain two spaces in a row. Take `href` from the raw HTML; a text extractor that squeezes spaces breaks the link.
- `content/associations/` holds the members. `docs` blocks with `filter: true` get a search box that ignores diacritics.
- A new content folder needs no registration: `data.find({ collection: '<folder>' })` reads it.
- When titles and links are collected in two passes, compare each title with the file name behind it: a list that is one place off still passes the link check. The four messages on `/stiri` and the Constitution links were corrected this way.
- A word joiner after every hyphen makes long compounds break inside a word in narrow cards. `nb()` glues only those up to 20 characters.
- Port numbers around 4870 were taken by other sites: check the page title before trusting a test.
- To trace a ring logo cleanly: enlarge, threshold, flood-fill the ring away, trace only the letters and draw the ring as a `<circle>`.
