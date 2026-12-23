# morphosis (Morphosis, birou de arhitectură și urbanism, Brașov)

Official site: http://www.morphosis.ro/ro/, read on 23 December 2026. Romanian only. Navy and grey-blue
from the logo and the first page, Jost. The first screen is the office's own line, "arhitectură +
urbanism + consultanță = servicii integrate", on navy beside one drawing.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| acasă | `/` |
| contact | `/contact`, last in the menu |
| profil | `/profil` |
| preocupări | Not carried over |
| competențe | `/competente`, in the "Profil" group |
| echipa, colaboratori, clienți | `/profil#echipa`, `#colaboratori`, `#clienti` |
| proiecte > arhitectură > clădiri civile, clădiri industriale | `/proiecte#cladiri-civile`, `#cladiri-industriale`; each project has its own page |
| proiecte > arhitectură > amenajări interioare | `/proiecte#amenajari-interioare` |
| proiecte > urbanism > p.u.g., p.u.z., p.u.d. și amenajări urbane | `/proiecte/urbanism#pug`, `#puz`, `#pud` |
| legislație | `/legislatie` |

The contact form stays on the official site and is linked from `/contact`.

## Questions for the office

- What are the year and stage of each architecture project, and which other interior design projects can be shown?
- What are the opening hours, legal name and registration data?
- What are the area and height of the Marub plan?
- Which acts should be listed under legislație?

## Choices

- The planning sheets (P.U.Z., P.U.D.) carry a copyright notice about copying and use for other purposes.
  They are not shown: the plans are described in text and the sheets are linked. The three overview maps
  and the architecture drawings carry no such notice and are linked as pictures.
- The texts for P.U.Z. Poiana Brașov and Modificare P.U.Z. Marub stand with their plans.
- The colleagues of the team list are shown, without the students in practice.
- Only the office number is shown, on every page.
- The address of the contact page is used.
- The laws are listed without links; the reader is sent to the legislative portal for the form in force
  (its `robots.txt` refuses ClaudeBot, so that link was not opened).
- The renderings are 693 px wide; nothing is shown much wider than that.

## For the next site

- `src/components/Gallery.tsx`: pictures in rows with a dialog. `crop` in the media file hides the text
  printed at the bottom of a board on the page; the dialog shows the whole board, and on a phone it
  scrolls sideways so that the text stays readable.
- `PlanList` in `src/blocks/Simple.tsx`: a list and short descriptions beside a tall map.
- Read a host's `robots.txt` in its own command. Nominatim refuses robots on `/search`.
