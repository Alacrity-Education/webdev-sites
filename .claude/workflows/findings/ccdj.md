# ccdj: Centrul Cultural „Dunărea de Jos” Galați

Source: https://ccdj.ro (Romanian only). Checked on 22 December 2026.

## Original menu and where each item went

The original has a flat menu of 11 items in two rows; five sections have their own small sub-menu. Those sub-menus became the dropdowns.

| Original | Here |
| --- | --- |
| ACASA | logo, `/`; its list of annual events also became `/evenimente` |
| SCOALA DE ARTE: Prezentare, Cursuri | `/scoala-de-arte`, `/scoala-de-arte/cursuri`; fees and contests from the same page got `/taxe` and `/concursuri` |
| EDITURA: Prezentare, Revista, Biblioteca, Carte postala | `/editura`, `/editura/revista`, `/editura/biblioteca`, `/editura/carte-postala` |
| CERCETARE FOLCLOR: Cercetare, Programe, Muzeul satului | `/cercetare`, `/cercetare/programe`, `/cercetare/muzeul-satului` |
| PROIECTE (and three project pages) | `/proiecte`, one section per project; photo galleries are links to the official site |
| DOINA COVURLUIULUI: Prezentare, Eveniment, Repertoriu | Ansambluri și studio: `/doina-covurluiului`, `/festival`, `/repertoriu` |
| VALURILE DUNARII: Prezentare, Eveniment | Ansambluri și studio: `/valurile-dunarii`, `/festival` |
| STUDIO INREGISTRARI | Ansambluri și studio: `/studio` |
| INTEGRITATE | Informații publice: `/informatii-publice/integritate` |
| INFORMATII PUBLICE | `/informatii-publice` plus `/rapoarte`, `/anunturi`, `/tarife` |
| CONTACT | `/contact`, the highlighted button |

Eleven items became seven and a button: the two ensembles and the studio share one group, and Integritate sits under Informații publice.

## Questions for the centre

- Upcoming events; latest edition of „Ceata lui Pițigoi”; latest editions of the brass band festival; next edition of „Doina Covurluiului”?
- Enrolment dates for the next school year; timetable; teachers of bass guitar, clarinet and țambal; current rules of „Perla Dunării”?
- PDF files of „Da” (cArtESENȚE 13) and of the brochure „La Dunăre de Sânziene”? They are listed here without a link.
- Opening hours of the centre and of the museums in Pădurea Gârboavele; dates of the next workshops?
- Concert programme of the brass band; current repertoire of the ensemble; state of the new performance hall?
- Which fees apply? County Council decision 367/2025 (from 1 September 2026) is used.
- Which ages and durations apply? The 2025–2026 poster is used.
- Which edition of the folklore festival should be shown? The August 2026 report (XIX edition) is used.
- „Nicolae Mantu” 2026: which edition is it? XVIII is used.
- In which year was the brass band founded? 2002 is used.
- „Pianul fermecat” 2026: in which hall was the contest? The poster gives Sala Rondă, and Sala de Spectacole for the gala.
- Do „Da” and „Umbra fulgului” belong to prose or to poetry? They are shown under poetry.
- Who is in the research department now? Carmen Serea is named, after the October 2026 report.

## Useful for the next site

- Text dumps collapse double spaces, and some file names contain two in a row. Take addresses from the raw `href`, not from extracted text. This broke about 20 links until it was checked.
- Monthly activity reports are the best source for a real events archive when a site has no calendar. They also contain pupils' names: copy only event names, dates and places.
- Archive photos often have the full-size file at the thumbnail's address without `tn_`.
- With seven menu items and long labels, the bar needs 1240 px. Both media queries in `site-menu.css` were raised to match.
- `EventList.tsx` sorts events into upcoming and past in the visitor's browser, so new files in `content/events/` move by themselves.
- Look at crowd and workshop photos at full size before linking them: two showed recognisable children and were taken out in the check. A crop of another festival photo replaced one.
- Text drawn outside the shared `keep()` helper (event titles) broke „XIII-a” after the hyphen on phones.
- An inset focus outline on phone menu rows needs side padding, or it covers the first letter.
