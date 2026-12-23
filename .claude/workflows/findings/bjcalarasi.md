# bjcalarasi

Biblioteca Județeană „Alexandru Odobescu” Călărași. Romanian only. Official site: https://www.bjcalarasi.ro

## Photos

The official site serves its images with `Cross-Origin-Resource-Policy: same-origin`, so browsers do not show them on other sites. `AGENTS.md` treats that as a refusal, so no photo or poster from it is linked or copied here. The logo is redrawn as SVG (`public/logo.svg`, `public/favicon.svg`). May it be used?

If photos are allowed: add records to `content/media/`, then give `image` to a `pageHead`, `split` or event, or use the `gallery` block. All of these accept pictures.

**For the next site:** check this header on one photo before designing, with `curl -sI <photo> | grep -i cross-origin-resource-policy`. A normal `curl` download works, so only the header or a browser shows it.

## Menu

Original main menu, 22 December 2026: Acasă, Despre noi, Informații publice, Transparență decizională, Noutăți, Contact, Galerie foto, SMARTLAB.

| Original | New place |
| --- | --- |
| Acasă | the logo |
| Despre noi > Scurt istoric | `/istoric` |
| Despre noi > Legislație | `/organizare#legislatie`, `#regulamente` |
| Despre noi > Conducere | `/conducere` |
| Despre noi > Organizare (regulation, chart, code of ethics) | `/organizare#regulamente` |
| Despre noi > Organizare > Carieră | `/organizare#cariera`: the four notices of 2026, the rest on the official page |
| Despre noi > Programe și strategii | `/proiecte`, with the yearly calendars at `#calendare` |
| Despre noi > Rapoarte și studii | `/organizare#rapoarte` |
| Informații publice > Solicitare informații | `/informatii-publice#legea-544` |
| Informații publice > Buget, Bilanțuri contabile | one table by year, `#buget`; `#salarii` |
| Informații publice > Achiziții publice | `#achizitii` |
| Informații publice > Declarații, Avertizor, Integritate instituțională | `#declaratii`, `#avertizor`, `#integritate` |
| Informații publice > Reviste | `#reviste` |
| Transparență decizională | group inside Informații publice, `#transparenta` |
| Noutăți and the events on the home page | `/noutati`, one page per item |
| Contact | `/contact` |
| Galerie foto | `/galerie`: album titles, opened on the official site |
| SMARTLAB, SmartLab Foto | `/smartlab`, official album page |
| Footer: Condiții și regulament | `/inscriere` |
| Footer: Linkuri utile, Intranet, cookies, privacy | official pages |
| Home: catalogue, holiday hours, figures, open government link | menu button, `content/notices`, home page, `#transparenta` |

"Pentru cititori" is new: halls, hours and enrolment. Transparență decizională moved inside a group to keep seven items. "Buletin informativ" has no page here. The partner logos on the home page were not carried over.

## What to edit for what

- Hours, phones, people, floors: `content/sections/*.json`. `order` runs from the top floor down. `imprumut-adulti` gives the usual hours on the home page.
- Temporary hours: `content/notices/*.json`. They change the bookmark on the home page and hide themselves after the last day.
- News and events: `content/events/*.json`. "Urmează", "În desfășurare" and "Încheiat" are worked out in the browser.
- Menu and footer: `content/globals/`. A group's `href` is where the footer sends its title.
- Text fields accept `[text](url)`, `**bold**` and `{{placeholder}}`. Blocks are in `src/site/blocks.tsx`.

## Style

Purple and red from the logo, Albert Sans, white pages. One motif, the red bookmark from the logo: large with today's hours on the home page, small at the top of the other pages. In CSS, a `polygon()` stored in a variable on `:root` cannot use another variable set lower down; write it where it is used.

## Questions for the library

- Photos of the building, the halls, SmartLab and the branch?
- Late fee and the tariffs of paid services?
- Results of the 2026 prose contest; events of 2027?
- Days and hours of the clubs in 2026–2027?
- Current SmartLab courses and time slots; floor of SmartLab and of Clubul Artelor Nirvana?
- Days for Sala Presei; hours on 25–26 December and 1–2 January; access for people with disabilities?
- Is the street number 1 bis or 1? 1 bis is used.
- How large are the holdings? The site uses over 350,000 items for holdings and 320,000 books for the online catalogue.
- How many staff are there? The site gives the 16 librarians of the home page.
- Who can borrow books home? The internal rules are used (people who live, work or study in the county).
- Which document is needed for children? The internal rules are used (a parent's identity card under 14).
- Is it Maria or Mariana Bratu, Maereanu or Măereanu? The contact page is used.
- What is Iulia Ivănescu's post? The staff page is used.

## Links

- The catalogue is linked at `https://tinread.bjcalarasi.ro/opac`, without `www`.
- `sgg.gov.ro`, `sts.ro` and the catalogue answer 403 to scripts, so open those three by hand.
