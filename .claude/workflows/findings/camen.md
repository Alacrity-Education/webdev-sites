# camen (sister site of bioanaliza)

Official website: https://www.camen.ro/ (read 22 December 2026; Romanian, with a shorter English part). `robots.txt` asks for ten seconds between requests. The booking and results services on their own subdomains refuse robots: they are linked and were never opened by a script.

## Photos: decision needed

The official site serves its files with `Cross-Origin-Resource-Policy: same-site`, so browsers do not show its photos on other sites. `AGENTS.md` treats that as a refusal: no photo, portrait, certificate picture or logo file from it is linked or copied here. The front page has our own drawing of a scanner (`src/components/Scanner.tsx`) and the name is set in type (`src/components/Brand.tsx`).

If photos are allowed, the best ones are the ultrasound rooms, the dental X-ray unit and the endoscopy room in the official gallery, and the ten portraits on the doctors' page.

**For the next site:** check this header on one photo before designing: `curl -sI <photo> | grep -i cross-origin-resource-policy`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă: Noutăți, Program | `/noutati`, `/contact#program` |
| Acasă: Sfaturi utile | the official page, marked as external |
| Despre noi: Medici | `/medici`, search by name, speciality and day |
| Despre noi: Misiune, Recrutare Personal | sections of `/despre-noi` |
| Despre noi: Parteneri, Certificări, Lucrări | `/parteneri`, `/certificari`, `/lucrari` |
| Despre noi: Studii de caz, Galerie foto | the official pages, marked as external |
| Despre noi, side menu: Dotare | `/dotare`, also in the menu |
| Despre noi, side menu: the other pages | links at the end of `/despre-noi` |
| Servicii (26 services in a side menu) | a dropdown: `/servicii` lists all; CT, ultrasound, dental radiology, gastroenterology, dentistry and the laboratory have pages; the others are sections of `/specialitati` |
| Programări | the highlighted button, `/programari`: the official online service and the phone numbers |
| Informații pacienți, side menu | sections of `/informatii-pacienti`, `/drepturile-asiguratilor`, and links to the official documents |
| Contact: Date de contact, Localizare pe harta, Program de lucru | `/contact` and its sections |
| Contact: Formular de contact | the official page, marked as external |
| Footer: Chestionar satisfacție | `/informatii-pacienti#chestionar`, which links to both official forms |
| English | `/en`, one page with links to the official English pages |

## Open placeholders

- CT: start date, hours, the doctor who reads the scans, prices, papers needed, whether the health insurance house pays.
- Prices of all services; hours and doctor for dental radiology; sample collection hours.
- Certificates in force: the published ones ended on 30 August 2025 (ANMCS) and 12 December 2018 (ISO 9001).
- Hours of Dr. Camen Dragoș; opening hours at weekends and on holidays.
- Photos and the logo (see above).

## Choices to check

- The scanner is "CT-5300" in the announcement and "CT-5300 PRO" on the service page. The announcement has no date.
- The European project ends on 17 August 2026 in the final press release and on 17 February 2026 in the first one. The final one is used, and `/noutati` says so. The releases do not name the CT, so the site does not connect them.
- The English part lists five more specialities than the Romanian one, and older hours. The Romanian pages are used in both languages.
- Dr. Ioviță is on the list of doctors but on no service page; "Consiliere psihologică" is our heading for her.

- The official "Despre noi" page compares the centre with others in the region. Those superlatives are left out; the dates (1985, 1995, 1998) are kept.
- The opening hours and the scanner announcement have no date, so the home page and `/contact` ask visitors to call first.
- The official contact page also names CMI Dr. Camen Dragoș and SC Analize Laborator SRL at the same address; `/contact` repeats them.

## What differs from the model in the code

- `doctors.json` and `services.json` replace the staff, practices and tests files. A service names its doctors by `id`; hours are written once.
- A link to a page or `#section` that does not exist stops the build (`src/data/site.ts`).
- Two root layouts, `src/app/(ro)` and `src/app/(en)`, share `src/app/Shell.tsx`; the 404 page is `src/app/global-not-found.tsx`.
- There is no list of laboratory tests: `/analize` links to the official one.
