# poparlan

Official website: https://poparlan.ro/ (read 23 December 2026, Romanian only, a plain copyright line in the footer, no terms page).
A family clinic in Piatra Neamț: about twenty specialities, laboratory, dentistry, pharmacy. Appointments by phone.
`robots.txt` keeps robots out of `/images/`, `/templates/` and `/media/`: nothing from there is linked or used (this includes the picture of the map on the contact page).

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

## Open placeholders

- Pediatrics: doctor and hours. Physiotherapy and neurosurgery: hours.
- Address of the page where the access code for laboratory results is used.
- Prices (dentistry, laboratory, consultations).
- Opening hours on holidays.
- A large photograph of the clinic; the published ones are at most 279 px wide, so they are shown at about that size.
- The logo as a file: the heart with the pulse line was redrawn from the head of the leaflet `triplu-test.pdf`, and the name is set in type.

## Choices to check

- Hours come from "Program cabinete", the fullest official page. No official page carries a date, so each timetable asks visitors to phone first. Other official pages give other hours for:
  laboratory (Mon-Fri 7-20, Sat 7-13), pharmacy (Sat 8-16, Sun 9-14), dentistry (Mon-Fri 9-12 and 15-19, Sat 9-12), obstetrics (Mon, Wed, Fri 12-19; Tue, Thu, Sat 9-14), ENT (Mon-Fri 8-13), endocrinology (Mon 14:30-17, Thu 16-18), cardiology (Fri 14:30-20, Sat 9-14), recovery (Mon-Fri 13-15, Sat 9-12).
- Dermatology, internal medicine and bone density are not in "Program cabinete" with hours, only on their own pages. They are marked "Confirmați ziua la telefon", and the front page shows no days for them (`"status": "confirm"` in `specialties.json`).
- Sample collection hours (Mon-Fri 7-11) are on the laboratory page only.
- Psychiatry, pneumology and pediatrics are on the sign in the reception photo. The first two have no page, so they are left out.
- E-mail: the front page of the official site gives one address after "email:" and another after "facebook:". The one after "email:" is used; the other belongs to the Facebook account, which is named on the contact page without a link, because the site gives none. The GDPR note has a third address, for data protection only.
- The official "Nutritie" and "Apifitoterapie, Homeopatie, Nutritie, Ayurvedica, Mezoterapie" are one entry, "Nutriție și homeopatie". "Reumatologie" and "Recuperare" are one entry, because the official page is one.
- One dentist appears with two family names; "Program cabinete" is followed.
- The family name is written Popârlan everywhere, as on the clinic's sign. The other names are written as published, without added diacritics.
- The test list is from April 2009 and the collection instructions from February 2009 (dates of the PDF files). Both pages say so before the list.
- RENAR LM 144 is stated without a date; visitors are told to ask for the current certificate.
- Descriptions of treatments and their effects are not copied; the articles for patients are linked.

## For the next site

- `src/components/WeekStrip.tsx`: Monday to Saturday as six small boxes beside each speciality, with today's in red. It is faster to scan than a table with a column for each day, and fits a phone.
- `src/components/Hero.tsx`: the panel's lower border is the pulse line and the heart stands on it. No photograph is needed.
- `src/data/site.ts` checks links to every `#section`, including the specialities.
