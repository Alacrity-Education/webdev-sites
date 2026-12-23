# cerurim

Source: the company's catalogue on https://cerurim.ro/ (12 pages, English only), read on 23 December 2026.
Page N is `https://cerurim.ro/files/mobile/N.jpg`.

## Original pages and where each one went

The original has no menu: the pages follow each other in a catalogue. The menu here is flat and keeps their order and names.

| Original page | Here |
| --- | --- |
| 1 Cover | `/` |
| 2 Our story | `/our-story` |
| 3 D02 ATLAS | `/rims#atlas` |
| 4 D03 ARTEMIS | `/rims#artemis` |
| 5 D06 TAURUS | `/rims#taurus` |
| 6 D36 ASTRA | `/rims#astra` |
| 7 D37 URSA | `/rims#ursa` |
| 8 S11 LYRA | `/rims#lyra` |
| 9 S21 OTHIN | `/rims#othin` |
| 10 Technical | `/technical` |
| 11 Quality | `/quality` |
| 12 Back cover (address) and the contact bar | `/contact` and every footer |

## Content choices

- The data of each rim stands once, in `content/rims/`. The cross-sections on the home page, the table by wheel size and the
  data sheets all read it.
- The cross-sections are traced from the catalogue drawings. Their proportions match the printed dimensions, so one unit in
  the SVG is one millimetre and all seven stand at the same scale.
- Pictures are cut out of the catalogue pages; `source` in `content/media/` names the page. Wheel photos stand with URSA, LYRA and OTHIN;
  ATLAS, ARTEMIS, TAURUS and ASTRA show the cut piece and the drawing.
- Figures on capacity and quality come with a request to ask for the current ones; ISO 9001 with a request for the certificate.

## Open placeholder

- Opening hours (`/contact`).

## Questions for the company

- Which of the seven rims are made now?
- What are the current yearly capacity and the years of experience?
- What are the number and validity of the current ISO 9001 certificate, and is SRAC still the issuer?
- What are the opening hours?
- Which partners should be named?
- Are there larger product photos, photos of the factory, and photos of ATLAS, ARTEMIS, TAURUS and ASTRA
  wheels without decals?

## For the next site

- A photo on a page with a vertical gradient: divide every row by the colour of its clean margin. The background becomes
  flat, and thin parts such as spokes stay whole. For dark objects the result also gives a clean transparent cut-out.
- Drawings in a catalogue: enlarge 12 times, threshold, keep the largest connected shape (this drops dimension lines and
  numbers), trace with `potrace`, then draw the dimensions again as text.
- Put the traced shapes as `<symbol>`s in one file under `public/` and use `<use href>`.
