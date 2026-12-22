# hipocrate: findings

Built on 22 December 2026 for https://hipocrate.webdev.alacrity.ro, a sister of `scoaladearteiasi`.
Official site: https://www.scoalapostlicealahipocrate.com/ (Romanian only).

## Original menu and where each item went

| Original item | Here |
| --- | --- |
| Acasă | "Acasă" and the logo, `/` |
| ȘCOALA POSTLICEALĂ (group with its own page) | group "Școala Postliceală": first link "Prezentarea școlii", `/scoala-postliceala` |
| ȘCOALA POSTLICEALĂ > CALIFICĂRILE PROFESIONALE | same group: `/calificari` and one page per qualification |
| Despre noi | `/despre-noi` |
| Contactaţi-ne | "Contactați-ne", `/contact` |
| Ştiri | "Știri", `/stiri`, with the five notices of 2026 |
| Galerie Foto | "Galerie foto", `/galerie-foto`; the closing band links the full official gallery |
| Side column on every page: regulation, P.A.S., C.E.A.C. strategy | `/scoala-postliceala#documente`, also in the group |
| News "Dosar înscriere" | `/inscriere`, the highlighted button |
| Echipa noastră, Calendar Evenimente (not shown in the bar) | not carried over: nothing about this school to show yet |

## How it differs from the model

- Content folders are `content/qualifications` and `content/news`. A qualification feeds the menu, the footer, the home list, `/calificari`, its own page and the "three years" cards.
- `SiteMenu` from `parts/` replaced the model's menu. `getMenu.ts` turns `"from": "qualifications"` into a small group. The two-column panel starts above 10 links, because a group that may not break across columns left the second one almost empty.
- A titled section has its heading on the left and the content on the right (`Section`; `wide` puts it above). This fills wide screens when a page has little text and few photographs.
- The home page opens with half text, half photograph, because the only strong photograph is upright and 960 px wide.
- `softBreak` in `noBreak.ts` puts soft hyphens in "balneofiziokinetoterapie". Without it the page was 427 px wide on a 320 px screen, and the crawl, menu and contrast tools did not notice. Measure `scrollWidth` on every page.
- Logo: redrawn from the admission flyer (`src/components/Mark`) until the school sends the original file. The rings alone are the motif in the closing band. The lettering is the open font Felipa, turned into paths.
- All photographs are linked. None is copied.

## Which source was used

- Accreditation: internal regulation 2025–2026 (O.M. 5424 of 23.09.2008, Monitorul Oficial 701 of 15.10.2008, O.M. 5000 of 23.08.2021). Other pages give 15.09.2008 for the journal, and the P.A.S. gives 23.11.2008 for the order.
- Hours: the same regulation (8–16 and 12–20; secretariat 8–16 / 10–18, without saying what the two ranges are). "Despre noi" gives 8–15 and 13–20 for classes.
- Fees and file: notice of 9 July 2026. It gives 2500 lei "for the theory courses"; an older page says the school fee includes the practice stages. Both are quoted on `/inscriere`.
- Enrolment year: 2026–2027 (July 2026), the newest notice.
- Graduates: 3128, from the P.A.S. of October 2024, not the older "about 3000". The 85% employment rate and the claim about the county hospital's staff were left out, because they are undated.
- "First school": the claim about Constanța is attributed to the school. The P.A.S. says first in Romania.
- Bus lines: from the poster in the notice "Important" of 9 July 2026. The same poster calls admission a "concurs de dosare", so `/inscriere` says that too.
- Map point: the building named after the school in OpenStreetMap. A search for the street and number returns a block of flats with the same number, 85 m away: search for the name of the organisation as well.
- Secretariat, Monday to Friday 11:00–14:00: from the competition notice of 20 January 2026 (scanned PDF, page 2), about that competition only.

## Left out on purpose

- Gallery photographs with a child or with names readable on diplomas, and one with other companies' banners.
- The press article linked from "Despre noi".

## Open placeholders

- Number of places, enrolment deadline, and the period for 2027–2028.
- Number, value and dates of the other instalments; what the 2500 lei cover.
- The file "Oferta educațională 2025–2026": named on the official site.
- Hours of the secretariat for the public, by day; address of the Facebook page.
- Events calendar.
- The original logo file and a larger photograph of the building.
