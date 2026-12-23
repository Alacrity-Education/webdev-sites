# poparlan

Source: https://poparlan.ro/. Romanian only.
A family clinic in Piatra Neamț: about twenty specialities, laboratory, dentistry, pharmacy. Appointments by phone.
`robots.txt` closes `/images/`, `/templates/` and `/media/`: nothing from there is linked or used.

## Original menu and where each item went

The original is one flat list of 15 items. They are grouped here, in the same order and with the same labels.

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Specialitati chirurgicale | Specialități: `/specialitati-chirurgicale`; obstetrics has its own page, `/obstetrica-ginecologie` |
| Specialitati medicale | Specialități: `/specialitati-medicale`, one section for each speciality |
| Laborator de analize medicale | Laborator: `/laborator`; its two PDFs became `/lista-de-analize` and `/autorecoltare` |
| Chestionar satisfactie pacienti, Evaluarea chestionarelor | Pentru pacienți: links to the official pages |
| Ecografie 4D | Specialități: `/ecografie` |
| Farmacie | `/farmacie`; the online shop is only linked |
| Stomatologie | Specialități: `/stomatologie` |
| Explorari si tratamente | Specialități: `/explorari-si-tratamente` |
| Rezultate analize online | Laborator: `/rezultate-analize` |
| Angajari | Contact: `/contact#angajari` |
| Program cabinete | the highlighted button, `/program-cabinete` |
| GDPR | Pentru pacienți: link to the official note |
| Contact | `/contact`; the message form is linked |

`/informatii-pacienti` is new: it gathers what the official pages say about services paid by the health insurance house.

## Questions for the firm

- Which days and hours apply now for each doctor, the laboratory and the pharmacy?
- Pediatrics: doctor and hours? Physiotherapy and neurosurgery: hours?
- Are psychiatry and pneumology consultations available?
- On which page is the access code for laboratory results used?
- Prices (dentistry, laboratory, consultations)?
- Opening hours on holidays?
- Which list of tests and which collection instructions apply now?
- RENAR certificate in force?
- How should each name be written?
- Can you send the logo as a file and a large photograph of the clinic?

## Choices

- Hours come from "Program cabinete". The request to confirm doctor, day and hour stands above every timetable, and no day is marked as today.
- In `specialties.json`, `"check": true` adds "Confirmați ziua la telefon" beside the hours; `"status": "confirm"` also keeps the days off the front page.
- Collection steps follow the laboratory's document completely, step by step.
- "Nutriție și homeopatie" and "Recuperare medicală și reumatologie" are one entry each.
- E-mail: the address after "email:" on the front page.
- The heart with the pulse line is redrawn from the leaflet `triplu-test.pdf`; the name is set in type.
- The family name is written Popârlan, as on the clinic's sign.
- The test list and the collection instructions carry their month.
- Articles for patients are linked, not copied.

## For the next site

- `src/components/WeekStrip.tsx`: Monday to Saturday as six small boxes beside each speciality. It is faster to scan than a table with a column for each day, and fits a phone.
- `src/components/Hero.tsx`: the panel's lower border is the pulse line and the heart stands on it. No photograph is needed.
- `src/data/site.ts` checks links to every `#section`, including the specialities.
