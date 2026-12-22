# sfantairina

Redesign of Fundația Sfânta Irina, a hospice in Voluntari (http://www.sfantairina.ro). Read on 22 December 2026.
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

Left out: the prayer, a campaign notice of another organisation, and an unsourced statistic, all on the home page.

## Where official pages differ

- E-mail: sfantairina@gmail.com (complaints, admission, jobs), sf.irina@paliativecare.ro (header, Informații utile, sponsorship). `/contact` and `/reclamatii` show both.
- Free of charge: only the presentation of January 2014 says so. The newest dated fact is the CAS Ilfov contract 432/01.07.2023, 273,08 lei a day. `/internare` shows both, with dates.
- Patients helped: over 2.600 (2014), 3.100 (2015). Only the second is used, with its date, on `/proiecte`.
- Opening: inauguration on 25 October 2005, care from 2006.
- Income tax: 2% in the overview and the presentation, 3,5% in the menu and on its page. 3,5% is used.
- Bank: First Bank on the transfer page, Piraeus Bank in the 2014 papers, same IBANs. First Bank is used.
- Admission telephone: the older job notice gives another number for the head nurse. The contact page is used.

## Placeholders

- What is free today, what a family pays, patients without insurance.
- Children, waiting time, length of stay, visiting hours, what to bring.
- Patients' rights and duties, personal data notice, accreditation status.
- Secretariat hours and its e-mail for audience requests; one valid complaints address.
- Present management and team, present funders and sponsors, history after 2011.
- Form 230 for this year and its deadline; updated sponsorship contract and tax limits.
- Whether the online donation platform is still used, and its address.
- Present jobs, with dates; support group timetable.
- Clinica Nera: present state and accounts. Where the book is sold. Whether workshops and charity events continue.
- Medical sources and date of the three questionnaires; a banner on the official home page names prof. dr. Pavel Chirilă as author.
- Name of the sponsor behind the sixth logo on Susținători (file name `logo-artri`).

## Notes

- Logo: `public/sigla.svg` holds the vector paths from page 1 of the 2014 presentation (`pdftocairo -svg`), in the colours of the website logo. `public/semn.svg` is its mark, the one motif.
- Photos are linked over `https`, in the 615 and 1024 px sizes WordPress made. Only the front page photo is a changed copy (cropped). The photo with a patient and the one with names on a board are not used.
- The map link opens the centre's own OpenStreetMap node.
- `content/pages` was written by a script; edit the JSON directly.

## For the next site

- Check a presentation PDF for a vector logo before tracing: `pdftocairo -svg -f 1 -l 1`.
- A medical unit may publish admission, complaints and audience rules in three separate places. Put admission on one page.
