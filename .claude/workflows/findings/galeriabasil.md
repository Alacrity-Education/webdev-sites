# galeriabasil: Galeria Basil, București

Source: http://galeriabasil.ro/ (read 22 December 2026). Romanian only. A small site of its own code, no template blocks.

## Original menu and where each item went

The original is one column, always open, in this order. The labels and the order are kept.

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Galeria Basil | `/galeria-basil` |
| Galeria Basil > Evenimente artistice (14 events, one page each) | `/evenimente-artistice`, one page, same order; each event links to its original page for the other photos |
| Cursuri | `/cursuri` |
| Cursuri > Desen / Pictura, Arhitectura, Accademia (photos only) | `/cursuri#desen-pictura`, `#arhitectura`, `#accademia` |
| Tabere de creatie | `/tabere-de-creatie` |
| Scoala de vara | `/scoala-de-vara` |
| Contact | `/contact` |
| Noutati (team building) | `/noutati` |

## Open placeholders

- Courses: timetable, length, group size, fees, enrolment, teachers, a text for the three subjects.
- Summer school: year, period, timetable, fee, age.
- Camps: dates, length, fee, ages and places, photos without recognisable children.
- Events: dates of those without a year, upcoming events. News: date and details of the team building offer.
- Contact: opening hours, legal name and registration, social pages.

## Differences between official pages

- Address: the Contact page gives Bd. Pache Protopopescu nr. 20, used everywhere. The page description and material from 2005 and 2008 give two older addresses. One of them (article of August 2005, poster of February 2008) is named once on the events page, so past events are not taken for the present address.
- Ages overlap as published: 4–11 hobby, 7–15 intensive, over 15 adults.
- Architecture is published as a course title and as two summer school courses. Admission to a university is not mentioned, so the site does not claim it.
- The newest dated text is from 2016. Courses, summer school, camps and team building have no date, so each asks the visitor to phone first.

## Choices

- Original text has no diacritics; they were added. Repeated exclamation marks were reduced to one.
- Three press articles are linked on the official site, not copied. The two short press quotes are the ones the gallery shows on its first page.
- Photos are resized or cropped copies in `public/images/`. The photos of classes and camps show children: two were cropped to hands and work only (`3-pictura-pe-sevalet`, `4-arhitectura`), the rest are not used.
- The wordmark is traced from the header picture (`public/wordmark.svg`), black on white and white on black. The gold is that of the original page panel; for text on white it is darkened to `#6f5820`.
- "Parterul" and "Mansarda" come from the names of the photo files; the page itself has no captions.
- Motif: the gold panel hanging over the lower edge of a photo, as on the original.

## For the next site

- A handwritten name over a photo can be traced: enlarge ten times, blur, threshold, erase the bright spots of the photo, then `potrace`. A letter spoiled by the background can be copied from the same letter elsewhere in the name.
- Photos of children at work can often be cropped to hands and work, which keeps the subject.
