# baroulcarasseverin

Redesign prototype for Baroul Caraș-Severin. Official site: https://www.baroulcaras-severin.ro/ , read on 22 December 2026.
Sister of `baroulsatumare`: same structure, own colour, dropdown menu and pages.

## Where the facts are

- `content/globals/bar.json`: name, contact, council, insurance house, SAJ coordinators, duty tables with their period, announcements.
- `content/globals/lawyers.json`: the registers, copied from the official lists (69 definitivi, 4 stagiari, 8 suspendați, 2 incompatibili).
  Name, town, enrolment date and phone only; the rest is linked. The lists carry no date, so the page says when they were read.
- To add a duty period, change `duty.from`, `duty.to`, `duty.period` and `duty.lists`. The browser marks it as running or over.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | the name at the left of the bar, and the footer |
| Conducere | `/conducere` |
| Tabloul avocaților: Avocați definitivi, stagiari, Societăți civile profesionale, suspendați, incompatibili, radiați | `/tabloul-avocatilor`, one section each; radiați is linked |
| CAA C-S: Comunicate, Conducerea filialei | `/casa-de-asigurari`; the council comes from the 2025 activity report |
| CAA C-S: Legislație/Acte normative, Informații utile, Proceduri/Instrucțiuni/Comunicate, Formulare | no page behind them; one placeholder on `/casa-de-asigurari` |
| CAA C-S: CAA România | external link in the menu |
| SAJ: Anunțuri | `/asistenta-judiciara`: duty tables and coordinators |
| SAJ: Regulament SAJ | `/inscriere-saj#regulament` |
| SAJ: Înscriere în SAJ | `/inscriere-saj`, with the 2027 form; the 2019 notice is under old versions |
| Contact | `/contact` |
| Home page: "Acces avocați" sign-in form | not brought over: a static site has no accounts |
| Home page: exams | `/examen`, new group "Anunțuri" |
| Home page: decisions, regulations, anti-money-laundering texts, UNBR rules | `/documente` |
| Home page: special curators | `/asistenta-judiciara#curatori` |

## Open placeholders

- opening hours
- application form, documents and income conditions for extrajudicial assistance
- current list of special curators (the published one is for 2019)
- current legal aid register and the deadline for the 2027 form
- duty tables from January 2027 for Reșița, and any for Caransebeș, Oravița, Moldova Nouă
- fees and bank accounts of the bar
- 2027 exam sessions
- insurance house: contact, legislation, procedures, forms
- members of the discipline and auditors' commissions; history of the bar

## Official pages that disagree

- Insurance house members at the end of 2025: 96 in the financial report, 95 in the activity report. The page gives both.
- Horațiu-Augustin Matuschka: member in the activity report, vice-president in the financial report. The page says so.

## For the next site

- `robots.txt` closes `/images/`, `/media/` and `/templates/`: no photos or logo were read, and the colour is our choice.
- Documents are under `/source/`, which is open. Items without a date carry the upload date, and the page says so.
- Several documents are scans: read them as pictures.
- One lawyer's official sheet carries another person's name, so no phone is shown there.
- Dates in the lists of definitivi and stagiari are day/month/year; in the list of radiați they are month/day/year.
