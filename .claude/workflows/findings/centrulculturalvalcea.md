# centrulculturalvalcea: findings

Site: Centrul Cultural Municipal Râmnicu Vâlcea, Romanian only (the original has one language).
Sources, read on 22 December 2026: https://centrulculturalvalcea.ro/ , https://filarmonica-valcea.ro/ and
https://www.cinemageosaizescu.ro/ . Their robots.txt files allow these pages, no crawl delay.
The theatre's own website was not used as a source and is not linked. Its shows are taken
from the philharmonic's calendar and the December 2026 cultural agenda (PDF).

## Name and structure

Local council decision 378 of 23 December 2025: Filarmonica „Ion Dumitrescu” took over Teatrul Municipal „Ariel”
and became Centrul Cultural Municipal Râmnicu Vâlcea on 1 January 2026; the merger took effect on 28 February 2026.
Three parts: Filarmonica, Teatrul Ariel, Cinema Geo Saizescu (regulation of 1 September 2026, art. 2).
Both documents are scans: look at the page images.

## Original menu and where each item went

| Original item | Here |
|---|---|
| Acasă | `/` |
| Home panels: Filarmonica, Teatrul Ariel, Cinema | Centrul Cultural ▾ `/filarmonica`, `/teatrul-ariel`, `/cinema`, and the home page |
| Home, Teatrul Ariel: Spre Website | `/teatrul-ariel` instead; check the theatre's own address before linking to it |
| Home: Unde ne găsești | `/unde-ne-gasesti` and the home page |
| Home: Agenții de bilete, Bilete.ro | Button „Bilete” `/bilete`, and the home page |
| Informații publice | Informații publice ▾ `/informatii-publice` |
| … Organizarea CCM, Bugetul CCM, Etică și integritate, Achiziții publice | Sections of `/informatii-publice`, with links to every official PDF |
| … Declarații de avere și interese | Link to the official page |
| Echipa CCM | `/echipa-ccm` |
| Concursuri și examene ↗ | Informații publice ▾ (the original lists it there too), external link |

New: `/program` with a page for each event, `/centrul-cultural`, and the group label „Centrul Cultural”, which is the
label of the same group in the original footer.

## Open placeholders (yellow „De completat” on the pages)

- Theatre: January 2027 shows, ticket prices, history, actors, repertoire, photographs
- Cinema: photographs of the hall and building
- Wheelchair access and parking at each hall
- Office hours of the secretariat; box office hours on public holidays
- Budgets for 2024–2026; procurement programmes for 2023–2026
- The institution has no logo of its own. The header uses its strip of three logos

## Differences between official pages, and what was used

- Cinema address: „nr. 2” on the home page, „nr. 2A” in the regulation and on the cinema site. 2A used.
- Studio hall: „Parcul Zăvoi” on the home page, „str. Știrbei Vodă nr. 11 (Parcul Zăvoi)” in the regulation. Both shown.
- Cinema desk: the prices page says daily except Monday from 10:00; the contact and home pages say Monday to Friday
  12:00–19:00 and weekends 11:00–19:00. The second is used: it appears twice and is the more specific.
- Seat: Calea lui Traian 138 B in the decision and regulation; the offices are at Bd. Tudor Vladimirescu 15. Both shown.
- Regulation: the official list dates it 1 September 2026; the stamp on its first page is from May 2026. The list's date is used.
- Choir conductor: older pages name Aurel Poenaru; Marian Stroe since November 2024 is used.

## How this branch is built

The template's CMS layer and blocks were deleted; plain React and one stylesheet, 0 `tsc` errors.

| To change | Edit |
|---|---|
| Menu, phones, halls, box office hours, ticket links | `src/site/facts.ts` |
| An event | `content/events/<date>-<slug>.json` |
| Public documents | `content/globals/documents.json` |
| Team | `src/site/team.ts` |
| Prices | `src/app/bilete/page.tsx`, `src/app/cinema/page.tsx` |
| Colours, type, layout | `src/site/site.css` |

- „Urmează” and past events are split in the browser. After reading the official sites again, change `CHECKED`.
- `Offices.tsx` handles days with two intervals (lunch break); `openStatus` in the shared `dates.ts` takes only one.
  On legal holidays it asks visitors to call.
- Photos and posters are linked, with `variants` for `srcset`. The logos in `public/` are traced from the
  institution's strip: the philharmonic's from its large PNG with `potrace`, the theatre's redrawn by hand without
  the small „teatrul ariel” text, the cinema's from the strip.
- The curved line between logos is the institution's own: it joins the three logos on its site and posters.

## For the next site

- Check that a port is free before `serve.mjs`: another site may answer on it. Compare the page title first.
- WordPress photo sizes are not always the same set: ask for each address once before using it in `srcset`.
- WordPress sites with The Events Calendar list events as JSON at `/wp-json/tribe/events/v1/events`.
- Take ticket-shop links as they stand on the official pages: bilete.ro asks AI crawlers to stay away, so do not open it.
- `SiteMenu.tsx`: pages reached by the highlighted button need `(!!cta && at(cta)) ||` in `whole`, or a group is marked.
