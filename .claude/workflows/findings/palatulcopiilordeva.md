# palatulcopiilordeva: findings

Sources: public pages of http://www.palatulcopiilordeva.ro and the documents they link to, read on 22 December 2026. robots.txt excludes only `/wp-admin/`. Romanian only.

## Original menu and where each item went

| Original | New address |
| --- | --- |
| Acasă | group "Acasă": Prima pagină (`/`) |
| Acasă > Înscrieri la cercuri 2026-2027 | group "Acasă": `/inscrieri`, also the one button |
| Despre noi | group "Despre noi": `/despre-noi`, its documents (`#documente`), complaints (`#sesizari`), and `/contact` for hours and addresses |
| Cercuri > Brad, Deva, Hațeg, Hunedoara, Orăștie > one page per club | group "Cercuri": `/cercuri` (all, with a town filter), then the five towns with their clubs. On a phone the group shows only the towns; each town page lists its clubs. The original's two Deva groups are one |
| Activități | group "Activități": `/activitati` |
| Activități > Carpatica Deva, Steluțele Dansului, Culorile copilăriei | `/activitati#carpatica`, `#stelutele`, `#culorile` |
| Activități > two Erasmus+ projects | `/proiecte#erasmus-youtube`, `/proiecte#erasmus` |
| Noutăți > Noutăți legislative | group "Noutăți": `/noutati` (with links to the official articles of 2017-2021), `/noutati-legislative` |
| Turism | `/turism` |
| Galerie foto | `/galerie-foto`: building and works without people; the official gallery is linked |
| Anunțuri > Concursuri și festivaluri 2026, Proiecte PNRR > two projects | group "Anunțuri": `/anunturi`, `/concursuri`, `/proiecte`, `/proiecte#pnrr`, `/proiecte#smartlab` |

Eight top-level items, as in the original. The order of the groups and of the towns is the original's. Club links in the menu are generated from `content/cercuri.json` (`src/Header/meniu.ts`), so a new club appears there by itself. Two clubs filed under another town in the page tree are under the town in their title.

## Where facts come from

- **Clubs:** the enrolment forms for 2026-2027 (one PDF per town) list 36 clubs. Names follow the forms. Teachers and descriptions come from the newest text of the club pages.
- **Rules for enrolment** (one form per club, medical certificate for sports, selection, minimum age): the same forms.
- **History, buildings, free participation, vision:** Plan de Dezvoltare Instituțională 2025-2029.
- **Director:** the announcement of 14 October 2026.
- **PNRR amounts and periods:** the press releases.

## Differences between official pages

- Secretariat: Mon-Thu 8:00-16:30, Fri 8:00-14:00 on Despre noi (October 2026, used) and Mon-Fri 8:00-16:00 in the page footer.
- Erasmus+ projects: 2020-2022 on their pages, finished in 2023 in the development plan (used).
- The home page speaks of 30 areas; the forms list 36 clubs, some in several towns. The site counts the forms.
- Ages: 5-19 in general, 4-19 for Sanitarii pricepuți, 6-19 for Dans popular, 6-18 for Muzică in Hațeg.
- The club pages for Muzică ușoară, Tenis and Turism give further names in brackets without explanation; only the main coordinator is shown.
- Five clubs have two coordinators' names in the official material; the most recent edit is used and should be confirmed: Dans modern (Deva), Teatru (Deva), Dans contemporan/modern (Hațeg), Pictură/Desen (Hațeg), Etnografie/Folclor (Hunedoara). A dance post for 2026-2027 was also put up for competition in October 2026.

## Online enrolment forms

On 22 December 2026 all five online forms answered that they no longer take responses. The site shows only the printable forms and says so. When the online forms reopen, set `formulareOnlineDeschise` to `true` in `src/site/date.ts` and change step 2 in `content/pages/inscrieri.json`.

## Open placeholders

- Club timetable for 2026-2027, announced as being prepared.
- Whether children can still enrol during the school year.
- Street number in Brad; phone numbers of the four town branches.
- Teachers of Automodele (Deva), Dans modern (Brad), Turism/Agroturism (Hunedoara).
- Descriptions for Teatru (Deva), Cultură și civilizație engleză (Hațeg), Dans modern (Brad), Turism/Agroturism (Hunedoara).
- Calendar of activities for 2026-2027. Hostel prices and booking.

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
- Read the linked forms and plans, not only the pages: here the current club list, the enrolment rules, the history and the director's name were only in PDFs. The Drive viewer (`/file/d/<id>/view`) can be opened in the shared headless browser and photographed; keep to its crawl delay.
- `main` already has `SiteMenu`; storing its `MenuItem[]` shape directly in `header.json` avoids a mapper.
- In zsh write `"${B}:src/..."`, not `"$B:src/..."`: the second fails and stops the rest of the command.
- `src/site/Usi.tsx`: arched doors with one object per area. `src/site/Poza.tsx`: photo with `srcset` from `variants`.

## Fixed after the independent check, 22 December 2026

- Secretariat: `/contact` gives both official versions; the footer marks Friday "de confirmat".
