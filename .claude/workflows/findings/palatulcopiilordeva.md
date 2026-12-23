# palatulcopiilordeva: findings

Sources: public pages of http://www.palatulcopiilordeva.ro and the documents they link to, read on 22 December 2026. robots.txt allows the public pages. Romanian only.

## Original menu and where each item went

| Original | New address |
| --- | --- |
| Acasă | group "Acasă": Prima pagină (`/`) |
| Acasă > Înscrieri la cercuri 2026-2027 | group "Acasă": `/inscrieri`, also the one button |
| Despre noi | group "Despre noi": `/despre-noi`, its documents (`#documente`), complaints (`#sesizari`), and `/contact` for hours and addresses |
| Cercuri > Brad, Deva, Hațeg, Hunedoara, Orăștie > one page per club | group "Cercuri": `/cercuri` (all, with a town filter), then the five towns with their clubs. On a phone the group shows only the towns; each town page lists its clubs. Deva is one group here |
| Activități | group "Activități": `/activitati` |
| Activități > Carpatica Deva, Steluțele Dansului, Culorile copilăriei | `/activitati#carpatica`, `#stelutele`, `#culorile` |
| Activități > two Erasmus+ projects | `/proiecte#erasmus-youtube`, `/proiecte#erasmus` |
| Noutăți > Noutăți legislative | group "Noutăți": `/noutati` (with links to the official articles of 2017-2021), `/noutati-legislative` |
| Turism | `/turism` |
| Galerie foto | `/galerie-foto`: building and works without people; the official gallery is linked |
| Anunțuri > Concursuri și festivaluri 2026, Proiecte PNRR > two projects | group "Anunțuri": `/anunturi`, `/concursuri`, `/proiecte`, `/proiecte#pnrr`, `/proiecte#smartlab` |

Eight top-level items, as in the original. The order of the groups and of the towns is the original's. Club links in the menu are generated from `content/cercuri.json` (`src/Header/meniu.ts`), so a new club appears there by itself. Clubs are listed under the town in their title.

## Where facts come from

- **Clubs:** the enrolment forms for 2026-2027 (one PDF per town) list 36 clubs. Names follow the forms. Teachers and descriptions come from the text of the club pages.
- **Rules for enrolment** (one form per club, medical certificate for sports, selection, minimum age): the same forms.
- **History, buildings, free participation, vision:** Plan de Dezvoltare Instituțională 2025-2029.
- **Director:** the announcement of 14 October 2026.
- **PNRR amounts and periods:** the press releases.

## Sources used

- Secretariat: Despre noi (October 2026).
- Erasmus+ projects: finished in 2023, from the development plan.
- Number of clubs: the enrolment forms.
- Ages: 5-19 in general, 4-19 for Sanitarii pricepuți, 6-19 for Dans popular, 6-18 for Muzică in Hațeg.
- Muzică ușoară, Tenis and Turism: the main coordinator is shown.
- Coordinators of Dans modern (Deva), Teatru (Deva), Dans contemporan/modern (Hațeg), Pictură/Desen (Hațeg), Etnografie/Folclor (Hunedoara): the most recent edit of the official material.

## Online enrolment forms

The site shows the printable forms and says so. When the online forms take responses, set `formulareOnlineDeschise` to `true` in `src/site/date.ts` and change step 2 in `content/pages/inscrieri.json`.

## Questions for the palace

- What is the club timetable for 2026-2027?
- Can children enrol during the school year?
- What is the street number in Brad, and what are the phone numbers of the four town branches?
- Who teaches Automodele (Deva), Dans modern (Brad) and Turism/Agroturism (Hunedoara)?
- How should Teatru (Deva), Cultură și civilizație engleză (Hațeg), Dans modern (Brad) and Turism/Agroturism (Hunedoara) be described?
- What is the calendar of activities for 2026-2027, and what are the hostel prices and booking?
- Who coordinates the five clubs listed under "Sources used"?

## What to change for what

| To change | Edit |
| --- | --- |
| A club | `content/cercuri.json` |
| Town address, forms, building | `content/locuri.json` |
| News and archive | `content/noutati.json` |
| Page text and block order | `content/pages/<slug>.json`; block fields are the prop types in `src/site/blocuri.tsx` |
| Menu, and the footer that repeats it | `content/globals/header.json` (clubs under the towns come from `content/cercuri.json`) |
| Colours, type, layout | `src/app/globals.css` (plain CSS) |

Photos are resized or cropped copies in `public/images/`; `source` in `content/media/*.json` names the page each came from. No photo shows a recognisable person. The logo and emblem are traced from the published logo, with the small lettering set again.

## For the next site

- Open linked online forms too, not only their addresses: they can be closed while the link still works.
- `SiteMenu` here has two additions: a group heading can be a link (`href` on `MenuGroup`), and `data-groups` on a panel that has headings, used for the four-column panel in `globals.css`.
- Read the linked forms and plans, not only the pages: here the current club list, the enrolment rules, the history and the director's name are in PDFs. The Drive viewer (`/file/d/<id>/view`) can be opened in the shared headless browser and photographed; keep to its crawl delay.
- `main` already has `SiteMenu`; storing its `MenuItem[]` shape directly in `header.json` avoids a mapper.
- In zsh write `"${B}:src/..."`, not `"$B:src/..."`: the second fails and stops the rest of the command.
- `src/site/Usi.tsx`: arched doors with one object per area. `src/site/Poza.tsx`: photo with `srcset` from `variants`.
