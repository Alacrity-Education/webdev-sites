# romtehnicconstruct

Source: https://romtehnicconstruct.ro/ (Romanian only), read on 22 December 2026. No `robots.txt`; a plain copyright line in the footer, no terms page.
Three pages: `index.html`, `servicii.html`, `contact.html`. The texts carry no date.

## Original menu and where each item went

A flat menu of five items, so this site has no dropdowns either. Same order and labels.

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Servicii | `/servicii`, with a link to each section |
| Proiecte | `/proiecte`: kinds of projects and the three photos, with a placeholder for the list of works |
| Despre noi | `/despre-noi`, from the welcome text and the quality text of the original front page |
| Contactați-ne | `/contact`; the contact form stays on the official page, linked from here |
| Politica de confidențialitate (footer) | placeholder on `/contact` |

## Open placeholders

- Works carried out: name, place, year, photos (`/proiecte`).
- ISO standards, issuer and validity of the certificates (`/despre-noi`).
- Tax code, trade register number, management, number of employees (`/despre-noi`).
- Valid mobile number, opening hours, privacy policy (`/contact`).

## Choices to confirm with the company

- The landline 0261 855 335 is the number on every page, because both official pages agree on it. The two mobile numbers,
  0748 220 625 (contact page) and 0728 117 109 (front page), are both on `/contact`, each with its source.
- The complex with offices and shopping galleries from the front page slider has no name, place or year, so it is only mentioned in the placeholder on `/proiecte`.
- Price and "best quality" claims were left out. So were the slider photos and the template icons, which nothing ties to the company's own works.
- The three photos have no caption in the original. They illustrate the kind of work and are not presented as the company's works.
- Logo redrawn as SVG: the tower from its corner points, the name in Cormorant SC (OFL), whose letters fit the original. The first screen shows the same tower, large.

## For the next site

- No large photo: the drawing in the logo can fill the first screen. A small script with a projective mapping (a homography from the unit square to each wall) places the windows in perspective.
- Before tracing a small logo, compare its lettering with open fonts at the same width. If one fits, its outlines are cleaner than a trace.
- When the published photos are 130 to 240 px wide, use 128 px squares beside the text, and the whole photo at its own size on inner pages.
- A photo shown at its own size needs a `max-width` in pixels as well: with `width: auto`, a photo that fails to load grew to the full column and covered the text above it. `PHOTOS=off` showed it on an inner page, not on the home page.

## Source notes taken off the pages

The pages now speak only to visitors. The earlier wording, with the source and date of each fact:

- Care dintre cele două numere de mobil este valabil și programul de lucru. Până atunci, sunați la telefonul fix înainte de a veni.
- Denumirea, localitatea, anul și fotografiile fiecărei lucrări, de la firmă. Prima pagină a site-ului oficial amintește un complex cu sedii de birouri și galerii comerciale, fără denumire, loc sau an.
- Firma își asumă întreaga responsabilitate pentru politica sa în domeniul calității și pentru obiectivele acesteia. Pe prima pagină a site-ului oficial, textul apare sub titlul „Certificări ISO”.
- Fotografiile sunt de pe pagina Servicii a site-ului oficial, unde nu au trecute locul și anul.
- Sunați la sediu, scrieți la [office@romtehnicconstruct.ro](mailto:office@romtehnicconstruct.ro) sau folosiți formularul de pe site-ul oficial. Programul de lucru nu este publicat, așa că sunați înainte de a veni.
- Surse: paginile [Acasă](https://romtehnicconstruct.ro/index.html) și [Servicii](https://romtehnicconstruct.ro/servicii.html) de pe site-ul oficial, citite la 22 decembrie 2026. Textele nu au dată; confirmați detaliile prin telefon.
- Surse: paginile [Contactați-ne](https://romtehnicconstruct.ro/contact.html) și [Acasă](https://romtehnicconstruct.ro/index.html) de pe site-ul oficial, citite la 22 decembrie 2026. Textele nu au dată; confirmați detaliile prin telefon.
- Textul firmei. Acest site nu are formular și nu cere date.
- [0748 220 625](tel:+40748220625), pe pagina de contact oficială / [0728 117 109](tel:+40728117109), pe prima pagină oficială
- [Formularul de pe site-ul oficial](https://romtehnicconstruct.ro/contact.html); cere numele, adresa de e-mail și mesajul
