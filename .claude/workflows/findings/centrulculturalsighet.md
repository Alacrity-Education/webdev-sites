# centrulculturalsighet: findings

Site: Centrul Cultural Sighetu Marmației, Romanian only (the original has one language).
Source: https://centrulculturalsighet.ro/ , read on 22 December 2026. There is no robots.txt; pages were read at most once a second.

## Original menu and where each item went

| Original item | Here |
|---|---|
| Button „Vezi Calendarul Nostru de Evenimente” | Button „Calendar” → `/calendar-evenimente` |
| Acasa | `/` |
| Festivaluri ▾ seven festivals | Festivaluri ▾, same order: `/festivaluri/pasti-in-maramures`, `folclor-mara`, `floare-de-colt`, `medieval-eternul-maramures`, `poezie`, `poveste-de-craciun`, `marmatia` |
| Centrul Cultural ▾ Despre Centrul Cultural | `/centrul-cultural-sighet` |
| Centrul Cultural ▾ Anuntiuri si Arhiva de Documente | `/documente`, links to the official documents |
| Evenimente | `/evenimente` |
| Departamente ▾ four departments | `/ansamblu-mara`, `/biblioteca-municipala`, `/casa-de-cultura`, `/scoala-de-arta` |
| Contact | `/contact` |
| Contact form | E-mail links, and a link to the official form |
| Footer: Planul Scolar Școala de Artă | `/scoala-de-arta#taxe` |

Added: „Toate festivalurile” (`/festivaluri`). Pages that have an address on the official site keep it.

## Open placeholders (yellow „De completat” on the pages)

- General opening hours of the Centrul Cultural
- Library: opening hours, membership and lending rules, history, size of the collection
- Performance hall: number of seats, hire conditions
- Art school: class timetable, enrolment dates for 2027–2028, what prof. Cornel Costiuc teaches
- Theatre section: rehearsal times. Ansamblul „Mara”: next selection
- Calendar for 2027 and the 2027 edition of each festival
- „Marmația” 2026: list of groups, programme of the scientific session. „Poveste de Crăciun”: day-by-day programme

## Differences between official pages, and what was used

- Head of the art school: Kovy Cristina (contact page), Ioan Dunca (school page, 2 October 2026 fee sheet, December 2026 poster). Ioan Dunca used.
- School fees: 2025–2026 and 2026–2027 are both linked. 2026–2027 used.
- Ansamblul „Mara”: 55, 57 and 58 years. 58 used (November 2026).
- „Marmația”: 55th edition on one page, 58th in the 2026 announcement. 58 used.
- Medieval festival: the calendar gives 14–17 May for all of „Sighet 700”; the announcement of 13 May gives 16–17 May for the festival and 14 May for the parade. The announcement is used.
- Poetry festival: 23–25 September and 15–17 October in the calendar; 24–26 September in the programme and in the report of the opening. 24–26 September used.
- „Viorel Costin”: 12–13 November in the calendar, 13 November in the last announcement and on the poster. 13 November used.
- „Cântecul Neamului”: the calendar has „Festivalul Național de Cântece de Cătănie și Cântece Patriotice”, 28–29 May. The regulations, the poster and the report say 28 May and use the name „Cântecul Neamului” for the same two sections. Those are used.
- „Floare de Colț”: 17.00 on the August poster, 18.30 on the festival's own poster. 18.30 used.
- Medieval parade, 14 May: 16.00 on the poster, 15.30 in the later article. 15.30 used.
- E-mail: a yahoo address on the fee sheet, contact@centrulculturalsighet.ro on the site. The second is used.
- „Poveste de Crăciun”: the opening evening has no date in its article. 5 December comes from the calendar and the photo's name.

## How this branch is built

The template's CMS layer and blocks were deleted; plain React and one stylesheet, 0 `tsc` errors.

| To change | Edit |
|---|---|
| Menu, contact details, documents | `src/site/facts.ts` |
| Festivals | `src/site/festivals.ts` |
| 2026 calendar | `src/site/calendar.ts` |
| An event | `content/events/<date>-<slug>.json`; with `festival`, the card opens the festival page |
| Colours, type, layout | `src/site/site.css` |

- The red strip on the home page and the list under „Urmează” pick the next event in the browser, on Romanian time. Without one, they say so with the date in `CHECKED` (`facts.ts`).
- The rope under page headings and the wheel on the library card are drawn from the emblem. The emblem file is cut from a 2338 px poster, where it is larger than in the logo file.
- 17 pictures are linked. The resized copies replace files of 0.9 to 16 MB, or are crops.

## For the next site

- Read every line of a poster before committing it: an accompanist listed with a coordinating teacher is probably a pupil.
- News posts often hold what the main pages lack. The descriptions of four festivals, the enrolment steps and the list of courses came from posts and posters, up to eight list pages back.
- A Treasury IBAN can really contain the letters XXXX. Check it with the mod 97 rule before calling it masked.
- Not used because of children or possible minors: the school concerts, several „Marmația” and „Paști” photos, „Regal folcloric” 2026, the „Mărturii din închisori” group photo. Not used because of mobile numbers: the theatre and „Mara” enrolment poster. The „Viorel Costin” trophy winner is not named. Two posters were cropped or replaced by a photo for the same reason.
- To test pages without asking the official site for every photo, answer those requests from local copies with Playwright's `route`.
