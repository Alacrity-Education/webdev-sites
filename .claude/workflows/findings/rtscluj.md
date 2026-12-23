# rtscluj

Source: https://rtscluj.ro/ (Romanian only), read on 23 December 2026. `robots.txt` allows the pages and closes
`/images/`, `/media/` and `/templates/`. All covers and the PDF samples are in `/images/`, so none of them is fetched,
shown or copied; the sample pages are reached through the firm's own product pages. No terms that limit reuse.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Teste cognitive: Matrici Progresive Color, Standard, Avansate, d2 | dropdown, one page each under `/teste/` |
| Teste clinice: TSCC, Inventarul de Depresie Beck, ASEBA | dropdown, one page each under `/teste/` |
| Programe educaționale: Da, poți! 4-7 ani | dropdown, `/programe/da-poti` (and the book for parents) |
| Cărți: 11 titles | dropdown, one page each under `/carti/` |
| Informații: Despre noi | `/despre-noi` (the home page there; here the home page is separate) |
| Informații: Contact | `/contact` |
| Informații: Cum comand? | `/cum-comand`, also the highlighted button |
| Informații: Tarife | `/tarife` |
| Informații: Licențiere | `/licentiere` |
| Informații: Parteneri | `/parteneri` |
| Informații: Politica de confidențialitate | `/politica-de-confidentialitate`: summary, with a link to the full text |
| Ultimele noutăți | home page, with the published dates |
| Abonare la noutăți, Facebook | links on `/contact` |
| ANPC (footer) | link on `/politica-de-confidentialitate` |

Group names, items and their order are the original ones. The groups with tests and books come before "Informații".

## Decisions

- No photo or logo file could be used. The name is set as text, and the first screen is a drawing: an answer sheet whose
  filled circles show the ages each instrument is for. Every row is a link, and the data is `ages` in `content/products/`.
- Colour: the green of the firm's site, as the ink of a printed form, with pencil grey.
- Prices are in one file, `content/globals/prices.json`; product pages, lists and `/tarife` read from it.
- Raven packages are shown with and without the General Manual, which is compulsory.
- WISC-IV and the SEC answer sheets are only on the price list, with no page of their own.
- The d2 page asks for psychologists with the right of free practice; the home page and `/licentiere` say so too.
- The order list is kept in the browser and opens an e-mail with the data the firm asks for. Nothing is sent from the site.

## Open placeholders

- Opening hours (`/contact`).

## Questions for the firm

- Which address should visitors and post use?
- From which date do the prices apply, and what does delivery cost?
- Which opening hours apply?
- Can the parts of a test package be bought separately, apart from ASEBA?
- Are SCID I, SCID II and KID-SCID available, and at what price?
- Can you send a logo file, book covers and a photograph for the site?
- What should be said about WISC-IV and the SEC answer sheets?
- Which page should visitors open for the diagnosis and clinical evaluation course? Until then `/licentiere` gives the phone number.
- Do the study requirements for cognitive tests also apply to d2, beside the right of free practice?

## For the next site

- Without photographs, a drawing that carries data (here ages) works better on the first screen than decoration.
- A drawing that stands both in a column and across the page needs `container-type: inline-size` and `cqi` units, not `vw`.
- For a price table on phones, a wrapping flex row with `order` is simpler than a grid: long prices do not overlap.
- Check prices by script: net + VAT = total, the parts add up to the package, every figure is on the source page.
- Take the share picture with `reducedMotion: 'reduce'`, or an opening animation is caught half way. Look at the file: a grid with a fixed height stretches its table.
