# kultkov

Kovászna Megyei Művelődési Központ / Centrul de Cultură al Județului Covasna, Sfântu Gheorghe. Existing website:
https://www.kultkov.ro/ (the same as www.cultcov.ro). Read on 22 December 2026, one request a second. `robots.txt` closes only `/new`.

Three languages: Hungarian at `/`, Romanian at `/ro`, English at `/en`.

## Original menu and where each item went

| Hungarian | Here |
| --- | --- |
| Aktuális | Aktuális: Hírek, Eseménynaptár (was in the side panel), Pályázatok (calls from the news) |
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
| Galerie, Harta culturală, Colaboratori | Not carried over |

English: Current, About us (About the institute, Fields) and Publications are kept; Contact and a list of news in the other languages were added.

## Sources used

- Workshop of 2026: dates from the report.
- Organisers: the pages mention the County Council, the centre and the Művészeti Népiskola.
- Graphic biennial 2026: the pages show the dates of the call and of the biennial's own website.
- Address: "Piața Libertății", as in the regulations and the calls.
- Staff: the chart approved in 2023.
- Háromszéki útirajzok: the year printed in the Hungarian list.
- "Értékeink nyomában": registration dates from the text.
- Two dates come from posters: the Csoma opening at 18.00 and the Perkő gathering on 14 June 2025.

## Questions for the centre

- Which opening hours, holiday hours and postal code apply, and is there step-free access?
- Which events, calls and dates are planned for 2027, and what about Mozsika and Perkő in 2026?
- Can the centre send the files of the staff list of 28 March 2025 and the list of posts of 30 March 2026, the budget, the annual reports and how to request public information?
- What are the current prices and stock of the books, and the year and price of the Csoma catalogue "A távolság közelsége"?
- When did entries to the 2026 graphic biennial close?
- Which are the registration dates of "Értékeink nyomában"?

## For the next site

- Three languages, some content in only one or two: posts and other records hold `hu`, `ro`, `en` only where the text exists (`Loc` in `src/lib/types.ts`). `pagePaths()` and `postPaths()` return the versions that exist, so `hreflang` and the language switch cannot promise a missing one.
- Before saying that an item exists in one language only, read the news lists of every language: the same event can have another title and date there. Two items were found this way (Perkő 2025 and the workshop of 2025).
- `LangSwitch.tsx` shows a missing version lighter and says so. The `others` block lists news of the other languages with a language label.
- `EventList.tsx` writes "ended" only for events with a later report; for the others it says that the date has passed.
- Ensembles are listed with name and town only.
- The emblem was traced from the vector PDF on the Logó page: `pdftoppm` at a high resolution, crop, `potrace`.
