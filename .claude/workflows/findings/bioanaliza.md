# bioanaliza (model for private laboratories and clinics)

Official website: https://bioanalizavs.ro/ (read 22 December 2026, Romanian only, no robots.txt, a general copyright line in the footer).

## How to adapt it to another laboratory

Copy `src/`, `postcss.config.js` and `content/` from this branch, then replace content. No component or CSS file names the laboratory.

**The same in every laboratory of this kind**

- Pages: about, accreditations, equipment, staff, patients' rights, personal data, list of tests, preparation, results, questionnaire, contact, collection points and hours.
- Components in `src/blocks/`, the search (`src/components/TestSearch.tsx`), the hours logic (`src/hours/`, `src/components/WeekHours.tsx`), the map from coordinates (`MapFrame.tsx`), menu, group row under the title (`GroupNav.tsx`), footer.
- The results rule: one link to the laboratory's public login page, the same for doctors and patients. No form here.
- The list of insured persons' rights is legal text that laboratories often publish. Check that this one does, and compare it line by line.
- The footer notice.

**To replace**

| What | Where |
| --- | --- |
| Name, address, phone, e-mail, official address, date read, results address, logo, colours, collection points with hours | `content/globals/lab.json` |
| Tests, groups, search example, prices with their date | `content/globals/tests.json` |
| Equipment and staff, by department | `equipment.json`, `staff.json` |
| Certificate facts and pages | `accreditation.json`, `content/media/1x-document.json` |
| Preparation rules | `preparation.json` |
| Questionnaires | `questionnaires.json` |
| Menu and legal links | `header.json`, `footer.json` |
| Page texts and source links | `content/pages/`: every address on the official site is in these files |
| Photos, logo, favicon, share image | `content/media/`, `public/` |
| Extra departments (here physiotherapy) | `content/pages/fizioterapie.json`, or delete it with its menu group |
| Typeface, if wanted | `src/app/layout.tsx` (Next.js needs its name in the code) |

**Notes on the content files**

- `{{contact.phone}}` in any text takes the value from `lab.json`; lists work too: `{{points.0.address.0}}`. An unknown name fails the build.
- Hours published without days: `"time": "7:30–9:30"`. With days: `"hours": {"week": [["07:00","15:00"], …7 entries, null = closed], "special": {"periods": []}, "holidays": "ask"}`, which adds the week table, the mark for today and "open now". `"unknown": [5, 6]` marks days the laboratory says nothing about, so they are never called closed.
- Several collection points: add them to `points`. The first one is used on the front page, in the footer and on the contact page.
- Prices: `"price": "25 lei"` on a test and `"pricesFrom": "1 martie 2026"` in the file. Leave out `noPrices` then.
- Preparation rules: `"rules": [{"title": "…", "items": ["…"]}]` and `"source"`. With no rules the page shows a placeholder and the phone number.
- `"drawing": "tubes"` on the front page takes its colours from `lab.json`. A clinic without a laboratory needs another picture.
- The logo was redrawn from the header picture. The staff photo and the equipment picture have their contrast restored, so they are copies (originals: `images/personal_backup.png` and `images/instruments_lab_backup.png` on the official site).
- The menu is a bar from 1400 px: six items with long labels, the logo and the phone number do not fit below that. Change it in `site-menu.css` and `globals.css`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Despre noi: Acreditari, Aparatura, Personal | `/acreditari`, `/aparatura`, `/personal` |
| Despre noi: Drepturile si obligatiile pacientilor | `/drepturile-pacientilor`, with a link to the full text |
| Despre noi: Confidentialitatea datelor personale | `/confidentialitate`, a summary with a link to the full text |
| Analize medicale | `/analize`, plus `/pregatire` |
| Rezultate | `/rezultate` |
| Chestionar de satisfactie: medici, pacienti | `/chestionar#medici`, `#pacienti`; the forms open on the official site |
| Chestionar de satisfactie: Evaluari 2016, Evaluari | `/chestionar#evaluari` |
| Contact | `/contact`, plus `/puncte-de-recoltare` |
| Cabinet fizioterapie: Despre noi, Personal, Aparatura, Chestionar, Servicii efectuate, Contact | sections of `/fizioterapie` |
| Cabinet fizioterapie: Drepturi, Confidentialitate | the laboratory's pages, same text |
| Footer: Politica de confidentialitate, Politica cookies | links in the footer |

## Open placeholders

- The days on which the hours apply, and the hours of the physiotherapy practice.
- Preparation rules.
- The accreditation certificate in force. The published one was valid until 16 December 2021.
- Which tests are covered by the health insurance house, and the papers needed.
- The exact address: "nr. 321" on the contact page, "bl. 321, parter" on the certificate.
- Prices are not published; the page says so.

## Choices to check

- Turbi Quick 972 appears twice in the official equipment list and once here.
- The asterisk on the two blood group tests has no explanation on the official page; it is kept with a note.
- Names of people are written as published, without added diacritics.
- The rights page is an extract: the opening paragraph is shortened, and the last section lists what is only on the official page.
