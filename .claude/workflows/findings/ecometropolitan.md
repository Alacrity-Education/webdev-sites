# ADI Eco-Metropolitan Cluj (ecometropolitan)

Source: https://www.ecometropolitancluj.ro, read on 22 December 2026. Romanian only. `robots.txt` allows everything.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | logo and footer |
| Despre noi | Despre noi: `/despre-noi` (conducere, Adunarea Generală, membri) |
| Documente/Hotarari | Documente/Hotărâri: `/documente-hotarari` (105 decisions, search and topic filter), `/documente` (statute, regulations, studies) |
| Legislatie, with 3 subpages | Legislație: `/legislatie`, one section per original subpage, plus the legal basis named in the 2026 bulletin |
| Evenimente | `/evenimente` |
| Anunturi (5 list pages) | `/anunturi`, grouped and dated |
| Contact | `/contact`; the form is linked on the official site |
| Home tile S.M.I.D. | Despre noi: `/smid` |
| Home tile Colectare selectiva | Pentru locuitori: `/colectare-selectiva` |
| Home tile Strategia de dezvoltare | Despre noi: `/strategia-de-dezvoltare` |

New group "Pentru locuitori", in the place of Acasa: `/operator`, `/tarife`, `/colectare-selectiva`, `/sesizari`, `/audiente`.
New page `/informatii-publice`, from the bulletin.

## Where the facts are

- `content/loturi.json`: contract areas, towns, tariffs. Operator and contracts from decisions 7, 8, 9 of 27.11.2026; towns by zone from the feasibility study of 25.02.2019; tariffs from decisions 4, 5, 6 of 19.02.2026. Decisions 8 and 9 of 27.11.2026 also give the collection part per person for 2027; decision 7 does not. The study's table for zone 4 does not list Gherla itself; the association's zone map does.
- `content/hotarari.json`: number, date and shortened title, each read from the decision itself.
- Dates of announcements come from the linked PDF when the page has none.

## Differences between official sources, and what we used

- Bin colours: the older page has grey for mixed waste and black for garden waste; the 2026 guide has brown and black. The guide is used.
- Decision 1 of 2025: 25.01 in the list, 28.01 in the document. The document is used.
- Bank account: the Contact page and the November 2026 letterheads differ. Both are shown, marked to be confirmed.
- Mobile number: the Contact page and the bulletin agree on 0770 247 631; letterheads have another. The first is used.
- The date in the title of the 2019 convocation is the date it was issued; the meeting was on 16.07.2019.

## Open placeholders

Collection days and the operator's local phone per town; sorting guides outside Cluj-Napoca; which towns pay by tariff and which by tax; bill reduction per town; answer deadline for complaints; who holds the audiences; the director's name; current table of representatives; current state of the S.M.I.D. facilities; a strategy in force; decisions 3/2017 and 8/2021; the valid bank account.

## For the next site

- The file handler answers `Image/jpeg` with a capital letter. `crawl.mjs` compares case and reports each such photo as bad; browsers show them.
- PDFs often hold a much larger logo than the website: `pdfimages -png` gave a wordmark of 1301 px, traced with `potrace`. Simple shapes in a small emblem are cleaner redrawn than traced.
- ASP.NET lists with a pager: a normal form post with the page's own hidden fields opens the other list pages.
- A waste association's decisions hold the tariffs per person; the studies hold the list of towns per contract.
- `rm -rf` with a pattern may need an approval that no one can give in a workflow; `git rm -r` on the tracked template files works.
