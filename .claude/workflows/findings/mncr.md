# mncr: findings

Site: https://mncr.webdev.alacrity.ro, branch `site/mncr`. Source: https://mncr.ro, read on 22 December 2026 (its `robots.txt` answers 404, so no rules). 29 pages, 13 news pages and the 404 page.

Romanian only. The original has flags for English and Hungarian, but those sections hold a welcome page, a history page and headings without content, so there is no second language to carry over. The Hungarian name of the museum stays in the seal and in the footer.

## Menu

The original has a main bar with seven groups, a top bar and a left box that repeats both. Here: six groups, Contact and the button Vizitare.

| Original | Here |
| --- | --- |
| Acasă | Logo and footer → `/` |
| Istoric | Muzeul → `/istoric` |
| Patrimoniu and its six pages | Muzeul, group Patrimoniu → `/patrimoniu`, `/patrimoniu/*` |
| Expoziții: Permanente, Temporare | Same group and labels → `/expozitii/permanente`, `/expozitii/temporare`, plus one page per museum site and `/expozitii/tururi-virtuale` (links from the original home page) |
| Evenimente Culturale: Sesiuni, Lecții deschise, Programe | Same group and labels → `/evenimente-culturale/*`; Noutăți 2026 → `/evenimente` |
| Cercetări: four items | Same group and labels → `/cercetari/*`; the seven sites and eight ethnography topics of the left menu are sections or cards there, with links to the official articles |
| Pedagogie Muzeală | Evenimente culturale → `/evenimente-culturale/pedagogie-muzeala`, with the yearly archive at the bottom |
| Publicații: Angustia, Cataloage, Cărți, Broșuri | Same group → sections of `/publicatii`; Broșuri has no content on the original, so it is left out |
| Comunicate de presă, Rapoarte de activitate | Informații publice → `/informatii-publice#comunicate`, `#rapoarte`; documents open on the official site |
| Informații publice and its subsections | Same label → sections of `/informatii-publice`, every item a link to the official site |
| Informații utile (hours, prices, access) | Button Vizitare → `/vizitare` |
| Informații utile: Museum Shop | `/publicatii#comanda` |
| Informații utile: Articole despre MNCR, Vă recomandăm, Carte de oaspeți, Ce ne place | `/informatii-publice`, last list, external links |
| Informații utile: Personal, Sponsori, Pliante, Souveniruri | Only Director has content, reached through Conducere in `/informatii-publice#institutie`; the manager is named on `/contact`. The others are empty and left out |
| Termeni și condiții, GDPR, Hartă site, Declarație accesibilitate | `/informatii-publice`, last list, external links |
| Informații publice: Date de contact ale punctelor muzeale, Formulare tip | `/contact`; the forms are in `/informatii-publice#solicitari` |
| Contact | Same label → `/contact` |

## Where to change what

| To change | Edit |
| --- | --- |
| Hours for "open now", prices, free entry | `content/globals/museum.json`; the strip on the front page repeats hours and prices in `src/site/Blocks.tsx` (`HomeHero`) |
| Address, hours, phone and directions of a museum site | `content/locations/*.json` |
| Menu and footer | `content/globals/header.json` |
| A page, a news item | `content/pages/<slug, / written as -->.json`, `content/events/*.json` |
| Look | `src/app/globals.css`; the ornament from the seal is `Emblem` in `src/site/ui.tsx` |

## Open placeholders

- Current fee for guided tours in Hungarian and English.
- Wheelchair access and parking at the four sites.
- Closing date and opening hours of the exhibition at Băile Figa.
- Text about the exhibition and the building in Miercurea-Ciuc.
- Collection figures by type after 2009; the year of the figure for restored objects.
- Open lessons and education programmes for the 2026–2027 school year.
- Current prices of publications.
- Full schedule of public audiences.

## Where official pages differ

The pages name the source and date used for hours, prices and the Băile Figa exhibition.

| Subject | Used here | Also published |
| --- | --- | --- |
| Hours, Sfântu Gheorghe | 2026 schedule: Tue–Fri 10–17, Sat 10–14 | Informații utile: Mon–Fri 10–16, weekend by appointment |
| Hours, Miercurea-Ciuc | News of 8 December 2026: Tue–Fri 10–16, with a request to call first | Home page: by appointment |
| Prices | Table of 1 March 2026: 12 / 6 / 3 lei | Informații utile: 6 / 3 / 1,50 lei |
| Guided tour | 20 lei per group (price table) | 20 lei per tour (schedule) |
| Audiences | Tuesday 14–16 | Also Wednesday and Thursday 10–14 |
| Inventory | About 28.872 items (Istoric) | 16.735 at the end of 2009 (Patrimoniu), shown with its year |
| Băile Figa exhibition | By appointment (news of July 2026) | Poster: Tue–Sun 10–18 |
| Latest Angvstia | Nr. 29, on the journal's own site | Nr. 26 (2022), on the museum's Publicații page |

## For the next site

- Opening hours and prices were only in two pictures on the home page.
- Addresses on the source contain runs of two or three spaces and `+`. Encode the spaces, keep their number.
- The left menu of an inner page can hold more than the main menu: 13 research articles, the 1998–2011 exhibitions and the yearly education archive were only there. Collect the links of every page and compare them with those of the new site.
- An archive year with a single article shows the article itself, not a list. Look for the sentence that says there are no articles, and open every archive year before linking to it: only the years with content are linked here.
- `museum.json` closes the museum on every legal holiday: `hoursOn` in `src/site/dates.ts` checks `isHoliday`.
- Object photos with their own grey background look cut when cropped. `ground` in `content/media` holds the colour of that background, so the object is shown whole on it.
- Take screenshots with the linked photos served from local copies: it avoids asking the museum's server for the same pictures at every check.
