# controlstarautomation

Source: https://www.controlstarautomation.ro/ (read on 23 December 2026). Romanian, one language, about 30 pages.
robots.txt allows reading; no terms page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` (logo; "Acasă" in the footer) |
| Noutati | its two notes of 20 November 2012 carry the home page text, which is on `/` |
| Produse | `/produse`: list of models with search, and all groups |
| Parteneri | `/parteneri` |
| Contact | `/contact`; the form is linked, not copied |
| Echipamente de proces | dropdown, `/echipamente-de-proces` |
| Regulatoare de panou, Indicatoare digitale, Inregistratoare | pages with the same names |
| Analizare de proces (ph, orp, conductivitate) | `/echipamente-de-proces#analizare` |
| Solutii modulare de conducere a procesului | dropdown "Soluții modulare", `/solutii-modulare-de-conducere-a-procesului` |
| Sistem de control HC900, MasterLogic PLC, Software Scada Experion HS, MatrikonOPC | pages with the same names |
| Sistem de conducere proces Experion LS | `/solutii-modulare-de-conducere-a-procesului#experion-ls` |
| Echipamente de camp | dropdown, `/echipamente-de-camp` |
| Traductoare de presiune, Traductoare de temperatura, Presostate | pages with the same names |
| Debitmetre, Traductoare de nivel, Manometre, Termometre, Termostate | "La cerere" on `/echipamente-de-camp`, each with its own #section |
| Echipamente wireless | dropdown "Wireless și senzori", `/produse#wireless` |
| Senzori Honeywell | same dropdown, `/senzori-honeywell`; the full list is the linked PDF |

## Content choices

- Ranges without published models stand under "La cerere", with the words of the group and partner pages.
- Labels of the data sheets follow the document that opens. Month and year are those printed in the document.
- Differentials of the VNS pressure switches are in mbar, as in the linked data sheet.
- The limit for VNS111 near −1 bar comes from the footnote of the same data sheet.
- The home page is ordered like a control loop: measuring, control, supervision. "Pornind de la aplicație" repeats only uses named on the product pages.
- Logo redrawn as SVG strokes from the published picture. The title on the first screen steps to the right like the logo.
- Photos are linked at their own size; no copies in git.

## Questions for the firm

- Which phone number, e-mail address and opening hours should be published?
- Which of the listed models can be ordered today?
- Which models are offered for analysers, flowmeters, level transmitters, manometers, thermometers, thermostats, wireless equipment and Experion LS?
- Which company registration details should be shown?

## For the next site

- A list of models with a small filter (`src/components/ModelIndex.tsx`) can find codes that stand only in tables and link to their row (`DataTable.tsx` gives each row an #id and marks it).
- Tables stack into labelled blocks on phones with `data-label` and CSS only.
- Logos made of even strokes are cleaner redrawn as SVG strokes than traced with `potrace`.
- The first page of a data sheet (`pdftotext -l 1`) gives its real title and date; check link labels against it.
- `SiteMenu` lays more than eight links out in two columns, row by row; force one column when the order matters.
