# kultkov

Kovászna Megyei Művelődési Központ / Centrul de Cultură al Județului Covasna, Sfântu Gheorghe. Existing website:
https://www.kultkov.ro/ (the same as www.cultcov.ro). Read on 22 December 2026, one request a second. `robots.txt` closes only `/new`.
No terms page; the footer has a copyright line only.

Three languages: Hungarian at `/`, Romanian at `/ro`, English at `/en`.

## Original menu and where each item went

| Hungarian | Here |
| --- | --- |
| Aktuális | Aktuális: Hírek, Eseménynaptár (was in the side panel), Pályázatok (calls were only in the news) |
| Magunkról: Intézményről, Szakterületek, two Szolgáltatásaink, Logó, Archívum | Magunkról; one page with sections. Archívum is an external link |
| Rendezvények: Őszi Közművelődési Napok, Háromszékünk, Benedek Elek, Jeles Napok | Rendezvények: recurring events first, the four old pages as external links |
| Zene, Néptánc | One group, Zene és néptánc, with both headings |
| Örökségünk: K.Ö.N. Napok, Nagyjaink, Tematikus utak, Tanleckék | Örökségünk, plus Népi mesterségek and Értéktár, from the centre's other websites |
| Ifjúság; side panel Tematikus évek, Projektek, Mesekunyhó | Rendezvények > Ifjúság és projektek |
| Sajtó: 2009, 2010, 2011 | Aktuális > Sajtó, external links |
| Átláthatóság | Átláthatóság |
| Side panel Kiadványok | Kiadványok, a main item |
| Side panel Honlapjaink | Magunkról > Honlapjaink |
| Médiatámogatók, log-in, registration, share buttons | Left out |

| Romanian | Here |
| --- | --- |
| Acasă, Contact, Transparență | the same |
| Despre noi: Despre instituție, Servicii, Referenți, Logouri | Despre noi; Referenți became Organizare, from the 2023 chart |
| Cărțile C.C.J.C. and side panel Publicații | Publicații |
| Proiecte: Bienala, Tabere | Proiecte, with the projects known from the news, and Dans și meșteșuguri |
| Noutăți | Știri și actualități |
| Galerie, Harta culturală, Colaboratori | Left out: no content |

English: Current, About us (About the institute, Fields) and Publications are kept; Contact and a list of news in the other languages were added.

## Where sources differ

- Workshop of 2026: the Hungarian poster gives 29 June – 5 July, the call and the report 3 July. The report is used.
- The report names the County Council and the Művészeti Népiskola as organisers; the call names the County Council and the centre. Both are mentioned.
- Graphic biennial 2026: the call says 6 May, the biennial's own website says that entries closed on 11 May. Both are shown.
- Address: "str. Libertății" in the page header, "Piața Libertății" in the regulations and in the calls. The second is used.
- Staff: 13 on an older page, 14 posts in the chart approved in 2023. The chart is used.
- Háromszéki útirajzok: the Hungarian list prints 2009, the Romanian text speaks of a journey in 2010. The printed year is used.
- "Értékeink nyomában": the text gives registration on 1–15 March 2026, the poster says 2025. The text is used.
- Two dates from posters: the Csoma opening at 18.00 and the Perkő gathering on 14 June 2025.

## Open placeholders

- Opening hours, holiday hours, postal code, step-free access.
- Events, calls and dates for 2027; Mozsika and Perkő in 2026.
- Files for the staff list of 28 March 2025 and the list of posts of 30 March 2026; budget, annual reports, how to request public information.
- Current prices and stock of the books; year and price of the Csoma catalogue "A távolság közelsége".

## For the next site

- Three languages, some content in only one or two: posts and other records hold `hu`, `ro`, `en` only where the text exists (`Loc` in `src/lib/types.ts`). `pagePaths()` and `postPaths()` return the versions that exist, so `hreflang` and the language switch cannot promise a missing one.
- Before saying that an item exists in one language only, read the news lists of every language: the same event can have another title and date there. Two items were found this way (Perkő 2025 and the workshop of 2025).
- `LangSwitch.tsx` shows a missing version lighter and says so. The `others` block lists news of the other languages with a language label.
- `EventList.tsx` writes "ended" only for events with a later report; for the others it says that the date has passed.
- The member lists of ensembles hold private phone numbers: only names and towns are shown, with a link to the official page.
- The emblem was traced from the vector PDF on the Logó page: `pdftoppm` at a high resolution, crop, `potrace`.
