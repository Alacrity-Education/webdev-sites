# sfantairina

Prototype for Fundația Sfânta Irina, a hospice in Voluntari (http://www.sfantairina.ro). Read on 22 December 2026.
Romanian only, as the original. 21 pages, plain CSS, own blocks in `src/blocks/site/`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre Noi > Misiune și istoric | `/despre-noi` |
| Despre Noi > Oamenii din Sfânta Irina | `/oameni` |
| Despre Noi > Informații utile | `/informatii-utile` |
| Despre Noi > Susținători | `/sustinatori` |
| Îngrijirea paliativă; Când e nevoie de Hospice?; Ce înseamnă tratament paliativ? | `/ingrijirea-paliativa`, three sections |
| Ce oferă Hospice Sfânta Irina?; Activități | `/ingrijirea-paliativa/ce-ofera-hospice-sfanta-irina` |
| Ce trebuie să știe / să facă familia? | `/ingrijirea-paliativa/familia` |
| Proiecte: Clinica Nera, Carte, Ateliere, Evenimente caritabile | sections of `/proiecte` |
| Proiecte > Conferințe / Simpozioane | `/proiecte/conferinte`, with the 2018 announcements |
| Donează; Transfer bancar; Numerar; Sponsorizări | `/doneaza` |
| Donează > 3,5%; 20% | `/doneaza/redirectioneaza` |
| Evaluarea riscului de cancer (top level) | last in the group Îngrijirea paliativă: `/ingrijirea-paliativa/evaluarea-riscului`, with links to the three questionnaires on the official site |
| Testimoniale | `/testimoniale` |
| Contact | group: `/contact`, `/audiente`, `/reclamatii`, `/locuri-de-munca` |
| (home) Galerie foto, În presă, Video | Despre noi > `/galerie-foto`, `/in-presa` |
| (home) audience and complaint rules | `/audiente`, `/reclamatii` |
| (home) job notice, `/angajam/`, older notice | `/locuri-de-munca` |
| (home) online donation platform | `/doneaza#online`, named without a link |
| (not in the menu) admission | the highlighted button, `/internare`: joins Informații utile and Contact |

Not carried over: the prayer, a campaign notice of another organisation and a statistic of the home page.

## Sources used

- E-mail: `/contact` and `/reclamatii` show sfantairina@gmail.com (complaints, admission, jobs) and sf.irina@paliativecare.ro (header, Informații utile, sponsorship).
- `/internare` shows the statement of the January 2014 presentation that care is free and the CAS Ilfov contract 432/01.07.2023, 273,08 lei a day, each with its date.
- Patients helped: 3.100 (2015), with its date, on `/proiecte`.
- Opening: inauguration on 25 October 2005, care from 2006.
- Income tax: 3,5%.
- Bank: First Bank.
- Admission telephone: the contact page.

## Questions for the foundation

- What is free today, what does a family pay, and how are patients without insurance received?
- Are children received, what are the waiting time, length of stay and visiting hours, and what should one bring?
- What are the patients' rights and duties, the personal data notice and the accreditation status?
- What are the secretariat hours and its e-mail for audience requests, and to which address are complaints sent?
- Who is in the management and team, who are the funders and sponsors, and what is the history after 2011?
- Which form 230 and deadline apply this year, and which sponsorship contract and tax limits?
- Is there an online donation platform, and at which address?
- Which jobs are open, with dates, and what is the support group timetable?
- What are the state and accounts of Clinica Nera, where is the book sold, and are there workshops and charity events?
- What are the medical sources and date of the three questionnaires? A banner on the official home page names prof. dr. Pavel Chirilă as author.
- Which sponsor does the sixth logo on Susținători belong to (file name `logo-artri`)?

## Notes

- Logo: `public/sigla.svg` holds the vector paths from page 1 of the 2014 presentation (`pdftocairo -svg`), in the colours of the website logo. `public/semn.svg` is its mark, the one motif.
- Photos are linked over `https`, in the 615 and 1024 px sizes WordPress made. Only the front page photo is a changed copy (cropped). Photos with patients or with names are not used.
- The map link opens the centre's own OpenStreetMap node.
- `content/pages` was written by a script; edit the JSON directly.

## For the next site

- Check a presentation PDF for a vector logo before tracing: `pdftocairo -svg -f 1 -l 1`.
- A medical unit may publish admission, complaints and audience rules in three separate places. Put admission on one page.
