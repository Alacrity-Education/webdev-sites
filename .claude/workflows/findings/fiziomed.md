# fiziomed (sister of bioanaliza)

Official website: https://fizio-med.ro/ (read 22 December 2026, Romanian only, no robots.txt, a plain copyright line in the footer).
A clinic with one address: consultations and physiotherapy first, medical tests second, appointments by phone.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Clinica Fizio-Med | `/` |
| Analize Medicale | `/analize-medicale` |
| Consultatii | `/consultatii` |
| Servicii Medicale | `/servicii-medicale` |
| Servicii decontate de CAS | `/servicii-medicale-cas` |
| Contact | `/contact`; the message form stays on the official site |
| Chestionar Satisfactie Pacienti (left column) | section on `/contact` and footer link; the form opens on the official site |
| Programari: phone (left column) | header, first screen, footer |

The original menu is flat, so this one is too, in the same order. The front page puts consultations and physiotherapy before the tests.

## Open placeholders

- Doctors, consultation days for each speciality, prices.
- Physiotherapy procedures and length of sessions.
- The tests in each category, collection hours, preparation, how results are received.
- Which consultations and scans are covered by the health insurance house, papers needed, date of the contract.
- Hours on Sunday and legal holidays: shown as "nepublicat", never as closed.

## Choices to check

- The ten services are grouped under three headings (physiotherapy and massage, investigations, treatments and counselling). The headings are ours, the items are the clinic's.
- "Bârlad" comes from the official page titles; the county and the diacritics were added.
- The list of services covered by insurance has no date on the official page, and ours says so.
- The official text about a "new" building has no date; here it is only called modern, as the clinic's own words.
- Other signs on the building in the photo are not on the official website, so they are not mentioned.

## For the next site

- A clinic that publishes little needs few blocks. The model's blocks for results, staff, equipment, accreditation, preparation and test search, and the conditions in `src/data/site.ts`, were removed here.
- `Hero` has a card with a small photo at its own size, the address and the hours (`.find` in `globals.css`). It suits any organisation whose only photo is small.
- The name is live text, not a picture, because the organisation has no logo file.
- Six short menu items and a phone number fit in one bar from 1320 px. Check 320 px too: the phone icon, the menu button and a two-line name were 5 px too wide.
