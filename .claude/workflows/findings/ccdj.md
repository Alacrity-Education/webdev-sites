# ccdj: Centrul Cultural „Dunărea de Jos” Galați

Source: https://ccdj.ro (Romanian only, no robots.txt). Checked on 22 December 2026.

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

## Open placeholders

- Upcoming events; latest edition of „Ceata lui Pițigoi”; editions of the brass band festival after 2014; next edition of „Doina Covurluiului”.
- Enrolment dates for the next school year; timetable; teachers of bass guitar, clarinet and țambal; current rules of „Perla Dunării” (only 2019 is published).
- PDF files of „Da” (cArtESENȚE 13) and of the brochure „La Dunăre de Sânziene”: they are listed here without a link.
- Opening hours of the centre and of the museums in Pădurea Gârboavele; dates of the next workshops.
- Concert programme of the brass band; current repertoire of the ensemble (the published list is from 2014); state of the new performance hall.

## Where official pages disagree

- Fees: County Council decision 367/2025 (from 1 September 2026) is used, not the 2025–2026 poster.
- Ages and durations: the 2025–2026 poster is used, not the older course page.
- Folklore festival: the August 2026 report (XIX edition) is used; the festival page still describes the XVIII.
- „Nicolae Mantu” 2026: rules and poster say XVIII, one report says XIII. XVIII is used.
- Brass band: a commemorative postcard gives 2002–2022, so 2002 is used; the sentence about an Ivanovici anniversary was left out.
- „Pianul fermecat” 2026: the poster gives Sala Rondă for the contest and Sala de Spectacole for the gala; the report names only the latter.
- „Da” and „Umbra fulgului” are listed with the prose collection, but their covers (nos. 13 and 14) carry the poetry design. They are shown under poetry.
- Research department: Carmen Serea in the October 2026 report, another name in earlier ones. The newest is used.

## Useful for the next site

- Text dumps collapse double spaces, and some file names contain two in a row. Take addresses from the raw `href`, not from extracted text. This broke about 20 links until it was checked.
- Monthly activity reports are the best source for a real events archive when a site has no calendar. They also contain pupils' names: copy only event names, dates and places.
- Archive photos often have the full-size file at the thumbnail's address without `tn_`.
- With seven menu items and long labels, the bar needs 1240 px. Both media queries in `site-menu.css` were raised to match.
- `EventList.tsx` sorts events into upcoming and past in the visitor's browser, so new files in `content/events/` move by themselves.
- Look at crowd and workshop photos at full size before linking them: two showed recognisable children and were taken out in the check. A crop of another festival photo replaced one.
- Text drawn outside the shared `keep()` helper (event titles) broke „XIII-a” after the hyphen on phones.
- An inset focus outline on phone menu rows needs side padding, or it covers the first letter.

## Fixed after the independent check, 22 December 2026

- Brass band: the page links the postcard for the year 2002. The official page says "100 years since the birth" of Ivanovici, which does not fit any year of this centre.
