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
| preocupări | Left out: nothing is published under it |
| competențe | `/competente`, in the "Profil" group |
| echipa, colaboratori, clienți | `/profil#echipa`, `#colaboratori`, `#clienti` |
| proiecte > arhitectură > clădiri civile, clădiri industriale | `/proiecte#cladiri-civile`, `#cladiri-industriale`; each project has its own page |
| proiecte > arhitectură > amenajări interioare | `/proiecte#amenajari-interioare`, with the one interior the office shows and a placeholder |
| proiecte > urbanism > p.u.g., p.u.z., p.u.d. și amenajări urbane | `/proiecte/urbanism#pug`, `#puz`, `#pud` |
| legislație | `/legislatie` |

The contact form stays on the official site and is linked from `/contact`.

## Placeholders

- Year and stage of each architecture project; more interior design projects.
- Opening hours; legal name and registration data of the company.

## Choices

- The planning sheets (P.U.Z., P.U.D.) carry a copyright notice about copying and use for other purposes.
  They are not shown: the plans are described in text and the sheets are linked. The three overview maps
  and the architecture drawings carry no such notice and are linked as pictures.
- The texts for P.U.Z. Poiana Brașov and Modificare P.U.Z. Marub are placed by their content (the
  certificate numbers, "Poiana de Jos", "Marub"). The area and height of the Marub plan are left out until
  the office confirms them.
- The team list has no date. The colleagues are shown; the three students in practice are left out.
- Mobile numbers that belong to named persons are left out; the office number is on every page.
- An older address on drawings from 2012 is not used; the contact page wins.
- Order 1071/2009 is left out of the list: a newer methodology, Mc 001-2022, exists. Question for the office: which acts should be listed?
- The laws are listed without links; the reader is sent to the legislative portal for the form in force
  (its `robots.txt` refuses ClaudeBot, so that link was not opened).
- The renderings are 693 px wide and there are no larger files, so nothing is shown much wider than that.

## For the next site

- `src/components/Gallery.tsx`: pictures in rows with a dialog. `crop` in the media file hides the text
  printed at the bottom of a board on the page; the dialog shows the whole board, and on a phone it
  scrolls sideways so that the text stays readable.
- `PlanList` in `src/blocks/Simple.tsx`: a list and short descriptions beside a tall map.
- Read a host's `robots.txt` in its own command. Nominatim refuses robots on `/search`.
