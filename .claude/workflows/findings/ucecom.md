# UCECOM (ucecom.ro)

Sources read on 22 December 2026: ucecom.ro and viatacm.ro (its robots.txt allows all).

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

"Formare și servicii" is new in the menu: the facts come from the yearbook and a picture. "Informatii utile" is not carried over.

## Sources used

- Entities: 401 = 367 + 34, from the yearbook 2026 (updated 28 October 2026). `/structura` also shows the figure of the structure chart, with its source.
- People: about 5,500 (yearbook and presentation).
- Schools: the 11 units of the yearbook.
- Adults trained: 1,309 graduates in 2025/2026 (yearbook).
- Gazette e-mail: the one on viatacm.ro.
- National Council substitutes: the list of May 2026 and the Congress decision of 14 May 2026 are both on `/organe-de-conducere`. The decision sets the Comisia de cenzori at 3 members and 1 substitute.
- Members: the PDF of 10 September 2026 (78).

## Questions for UCECOM

- How many entities, people, school units and members are there now?
- How many substitutes does the National Council have: 30 or 31?
- Who are the members of the Comisia de cenzori?
- What are the office hours, the membership fee and the application form?
- What are the university admission terms, the course list, dates and prices?
- Can UCECOM send the bulletin archive for 2021, the dates of the news and the function of each council member?

## Left out on purpose

- Member e-mail addresses (they are in the linked PDF).
- Texts and photos of viatacm.ro: its terms reserve reproduction. Only titles, dates and links are used.
- For institutional relations only the telephone is shown.

## For the next site

- File names may contain two spaces in a row. Take `href` from the raw HTML; a text extractor that squeezes spaces breaks the link.
- `content/associations/` holds the members. `docs` blocks with `filter: true` get a search box that ignores diacritics.
- A new content folder needs no registration: `data.find({ collection: '<folder>' })` reads it.
- When titles and links are collected in two passes, compare each title with the file name behind it: a list that is one place off still passes the link check. The four messages on `/stiri` and the Constitution links were corrected this way.
- A word joiner after every hyphen makes long compounds break inside a word in narrow cards. `nb()` glues only those up to 20 characters.
- Port numbers around 4870 were taken by other sites: check the page title before trusting a test.
- To trace a ring logo cleanly: enlarge, threshold, flood-fill the ring away, trace only the letters and draw the ring as a `<circle>`.
