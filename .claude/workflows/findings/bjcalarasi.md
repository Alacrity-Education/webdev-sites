# bjcalarasi

Biblioteca Județeană „Alexandru Odobescu” Călărași. Romanian only. Official site: https://www.bjcalarasi.ro

## Photos: decision needed

The official site serves its images with `Cross-Origin-Resource-Policy: same-origin`, so browsers do not show them on other sites. `AGENTS.md` treats that as a refusal, so no photo or poster from it is linked or copied here. The logo was redrawn as SVG before this was noticed; confirm that it may be used, or replace `public/logo.svg` and `public/favicon.svg`.

If photos are allowed later: add records to `content/media/`, then give `image` to a `pageHead`, `split` or event, or use the `gallery` block. All of these still accept pictures.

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

"Pentru cititori" is new: halls, hours and enrolment had no menu entry of their own. Transparență decizională moved inside a group to keep seven items. "Buletin informativ" has no page here because the original has no content yet. The partner logos on the home page were not carried over.

## What to edit for what

- Hours, phones, people, floors: `content/sections/*.json`. `order` runs from the top floor down. `imprumut-adulti` gives the usual hours on the home page.
- Temporary hours: `content/notices/*.json`. They change the bookmark on the home page and hide themselves after the last day.
- News and events: `content/events/*.json`. "Urmează", "În desfășurare" and "Încheiat" are worked out in the browser.
- Menu and footer: `content/globals/`. A group's `href` is where the footer sends its title.
- Text fields accept `[text](url)`, `**bold**` and `{{placeholder}}`. Blocks are in `src/site/blocks.tsx`.

## Style

Purple and red from the logo, Albert Sans, white pages. One motif, the red bookmark from the logo: large with today's hours on the home page, small at the top of the other pages. In CSS, a `polygon()` stored in a variable on `:root` cannot use another variable set lower down; write it where it is used.

## Open placeholders

- Photos of the building, the halls, SmartLab and the branch.
- Late fee and the tariffs of paid services (shown at the library).
- Results of the 2026 prose contest; events of 2027.
- Days and hours of the clubs in 2026–2027.
- Current SmartLab courses and time slots; floor of SmartLab and of Clubul Artelor Nirvana.
- Days for Sala Presei; hours on 25–26 December and 1–2 January; access for people with disabilities.

## Differences between official pages

- Street number: 1 bis in the 2026 regulation and the 2026 contest rules (used), 1 on the contact page and the October 2026 poster.
- Holdings: over 350,000 items and 320,000 in the history; the home page gives 320,000 books in the online catalogue. The site uses the first for holdings and the last for the catalogue.
- Staff: 27 in the history, 23 posts in the 2026 chart, 16 librarians on the home page. The site gives only the 16.
- Home loans: for people who live in the county (conditions page), or who live, work or study there (internal rules, used).
- Children: birth certificate (conditions page), or a parent's identity card under 14 (internal rules, used).
- Names: Maria or Mariana Bratu, Maereanu or Măereanu. The contact page is used.
- Iulia Ivănescu is an adviser on the staff page and deputy economic director in the 2025 declarations. The staff page is used.

## Links

- The catalogue is linked at `https://tinread.bjcalarasi.ro/opac`, without `www`.
- `sgg.gov.ro`, `sts.ro` and the catalogue answer 403 to scripts, so open those three by hand before a presentation.
