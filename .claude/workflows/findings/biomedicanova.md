# biomedicanova

Official website: https://biomedica-nova.ro/ (read 23 December 2026, Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi: Laborator, Acreditare, Control Extern de Calitate, Noutati | `/despre-noi`, `#acreditare`, `#control-extern`, `#noutati` |
| Analize: ten groups | `/analize`, one section for each group, with the original slugs as `id` |
| Profile sanatate: 21 profiles | `/profile`, one card for each profile, with the original slugs as `id`; the word "Profil" is left out of the names |
| Medici: Chestionar Satisfactie, Rezultate Analize Online | `/medici#chestionar`, `/medici#rezultate`; the forms open on the official site |
| Pacienti: the same two | `/pacienti#chestionar`, `/pacienti#rezultate`; the forms open on the official site |
| Aparatura | `/aparatura`, under Despre noi in the menu |
| Certificari | `/certificari`, under Despre noi in the menu; each certificate opens on the official site |
| Contact | `/contact`, with the hours and all working points |
| Personal data notice (opens on the home page) | `/pacienti#date-personale`, a short version; the full text opens on the official site |

The eight top items became six: Aparatură and Certificări moved under Despre noi.

## Questions for the laboratory

- Prices, and how to prepare for each kind of sample?
- Which papers are needed for the tests covered by the county insurance house?
- Which working points are open now, with which hours, and what is collected there? Six are shown.
- The number and validity of the current accreditation certificate?
- Do the opening hours of the head office still apply, and what are the holiday hours?
- Which devices are in use now?
- Larger photos of the laboratory, and the logo as a vector file?

## Choices to check

- Logo redrawn as SVG from the small original: the four triangles are geometric, the name is set in EB Garamond.
- Test names keep the published wording; the abbreviations "form." and "ant." are written out.
- `also` in `tests.json` holds other names people search for ("glicemie", "PCR"). They are not shown.
- No "open now" and no "today" mark; visitors are asked to phone first.
- Map links search for the address.

## For the next site

- Code started from armedica, with fewer blocks. New: `Diamond`, `Profiles`, `Schedule`, `Certificates`, `Equipment` with photos.
- `TestSearch` clears its filter when a menu link points to a group that is filtered out.
- The menu is a bar from 1200 px. Footer groups with more than 12 links show only the first.
- The official photos of the laboratory are 643 px wide strips, shown at most at that size; the first screen is a drawing.
