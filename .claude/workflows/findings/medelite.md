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
- DERMAPEN appears only in an undated notice on the official home page: shown under Anti Aging with a request to phone first.
- The age of the clinic is not stated: the official text gives an undated number of years.
- The bank account is left to the official contact page.
- Map: house number 149 from OpenStreetMap; it agrees with the centre of the clinic's own map link.

## Placeholders

- Logo and brand colours: `robots.txt` keeps `/images/`, `/css/` and `/uploads/` from robots, so nothing there was opened.
  The name is set in text and the colour is a proposal.
- Photos of the clinic, with consent to use them.
- Specialisation and presentation of each doctor.
- Opening hours by day, price of a consultation.

## For the next site

- A site can allow its pages and refuse its picture folders in `robots.txt`. Then draw something instead of linking photos.
- `src/components/Hand.tsx`: a hand made of thick round-ended strokes and one shape; easy to recolour or turn.
- `"services": true` in `header.json` fills the dropdown from `content/services/`, so menu, lists and pages cannot disagree.
- Groups of 16 + 12 links with three headings balance in two columns of `SiteMenu` at `max-width: 46rem`.
