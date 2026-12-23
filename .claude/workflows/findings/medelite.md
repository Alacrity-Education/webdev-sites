# medelite (Med Elite, Sibiu)

Source: https://www.med-elite.ro/, read on 22 December 2026. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Despre Med Elite | `/despre-noi` |
| Servicii oferite (four groups, 28 treatments) | dropdown with the same groups, order and labels; `/servicii`; one page per treatment at the original address without `.html` |
| Informații utile | `/informatii-utile` |
| Cazuri clinice | link to the official page (patient photos are not shown here) |
| Contact | `/contact` |
| Footer: Galerii de imagini | link to the official page, in the footer and on `/despre-noi` |
| Footer: Programare online; home: newsletter | links to the official home page, where the forms are |
| Harta site-ului | `/servicii` and the footer list every page |

## Content decisions

- Treatment texts are the clinic's own sentences, shortened to what the procedure is, for whom, how it goes and what follows.
  Left out: results, satisfaction, comparisons, guarantees, study results, medicine brand names.
- "Pe scurt" on a treatment page only repeats figures from the same page of the official site.
- DERMAPEN comes from a notice on the official home page: shown under Anti Aging with a request to phone first.
- The age of the clinic is not stated.
- The bank account is left to the official contact page.
- Map: house number 149 from OpenStreetMap; it agrees with the centre of the clinic's own map link.

## Questions for the clinic

- Can the clinic send its logo and brand colours? `robots.txt` keeps `/images/`, `/css/` and `/uploads/` from robots, so nothing there was opened; the name is set in text and the colour is a proposal.
- Can it send photos of the clinic, with consent to use them?
- What are the specialisation and presentation of each doctor?
- What are the opening hours by day and the price of a consultation?

## For the next site

- A site can allow its pages and refuse its picture folders in `robots.txt`. Then draw something instead of linking photos.
- `src/components/Hand.tsx`: a hand made of thick round-ended strokes and one shape; easy to recolour or turn.
- `"services": true` in `header.json` fills the dropdown from `content/services/`, so menu, lists and pages cannot disagree.
- `joined()` in `src/components/Md.tsx` also keeps ranges and their unit on one line ("6-8 săptămâni"): browsers break after the hyphen.
- `site-menu.css`: CSS `columns` with a `max-height` cannot be scrolled down. On a window lower than the panel, the links that do not fit
  go outside it, sideways, and cannot be reached; `menu-test.mjs` passes because its window is tall. Here the long panel is a grid:
  the group of 16 in two columns, the other three groups beside it. Test long panels at a height of 600 to 700 px too.
