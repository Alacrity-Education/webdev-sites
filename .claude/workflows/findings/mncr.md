# mncr: findings

Site: https://mncr.webdev.alacrity.ro, branch `site/mncr`. Source: https://mncr.ro, read on 22 December 2026. 29 pages, 13 news pages and the 404 page.

Romanian only. The Hungarian name of the museum stays in the seal and in the footer.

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
| Publicații: Angustia, Cataloage, Cărți, Broșuri | Same group → sections of `/publicatii`; Broșuri is not carried over |
| Comunicate de presă, Rapoarte de activitate | Informații publice → `/informatii-publice#comunicate`, `#rapoarte`; documents open on the official site |
| Informații publice and its subsections | Same label → sections of `/informatii-publice`, every item a link to the official site |
| Informații utile (hours, prices, access) | Button Vizitare → `/vizitare` |
| Informații utile: Museum Shop | `/publicatii#comanda` |
| Informații utile: Articole despre MNCR, Vă recomandăm, Carte de oaspeți, Ce ne place | `/informatii-publice`, last list, external links |
| Informații utile: Personal, Sponsori, Pliante, Souveniruri | Director is reached through Conducere in `/informatii-publice#institutie`; the manager is named on `/contact`. The others are not carried over |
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

## Questions for the museum

- What is the fee for guided tours in Hungarian and English?
- Is there wheelchair access and parking at the four sites?
- When does the exhibition at Băile Figa close, and what are its hours?
- How should the exhibition and the building in Miercurea-Ciuc be described?
- What are the present collection figures by type, and from which year is the figure for restored objects?
- Which open lessons and education programmes are planned for the 2026–2027 school year?
- What are the prices of the publications?
- On which days and hours are public audiences held?
- Should the site have English and Hungarian versions?

## Sources used

The pages name the source and date used for hours, prices and the Băile Figa exhibition.

- Hours, Sfântu Gheorghe: the 2026 schedule, Tue–Fri 10–17, Sat 10–14.
- Hours, Miercurea-Ciuc: the news of 8 December 2026, Tue–Fri 10–16, with a request to call first.
- Prices: the table of 1 March 2026, 12 / 6 / 3 lei; guided tour 20 lei per group.
- Audiences: Tuesday 14–16.
- Inventory: about 28.872 items (Istoric); the figure of 16.735 (Patrimoniu) is shown with its year, 2009.
- Băile Figa exhibition: by appointment (news of July 2026).
- Latest Angvstia: Nr. 29, on the journal's own site.

## For the next site

- Opening hours and prices are in two pictures on the home page.
- Addresses on the source contain runs of two or three spaces and `+`. Encode the spaces, keep their number.
- The left menu of an inner page can hold more than the main menu: 13 research articles, the 1998–2011 exhibitions and the yearly education archive are linked there. Collect the links of every page and compare them with those of the new site.
- An archive year with a single article shows the article itself, not a list. Look for the sentence that says there are no articles, and open every archive year before linking to it: only the years with content are linked here.
- `museum.json` closes the museum on every legal holiday: `hoursOn` in `src/site/dates.ts` checks `isHoliday`.
- Object photos with their own grey background look cut when cropped. `ground` in `content/media` holds the colour of that background, so the object is shown whole on it.
- Take screenshots with the linked photos served from local copies: it avoids asking the museum's server for the same pictures at every check.
