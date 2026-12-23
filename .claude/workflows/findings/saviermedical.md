# saviermedical

Official website: https://saviermedical.ro/ (read 23 December 2026, Romanian only). Code taken from `armedica` and cut down.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Servicii | `/servicii` |
| Fotografii | `/fotografii` |
| Referinţe | `/referinte`, a dropdown of its sections |
| Referinţe: Spitale; Film/filmări; Sport Arena | `/referinte#spitale`, `#film`, `#sport`; the full sports gallery opens on the official site |
| Legaturi utile, Legislaţie | `/informatii-utile#legaturi`, `#legislatie`, grouped under "Informații utile" to keep the bar at seven items |
| Parteneri | `/referinte#parteneri` |
| Noutăţi | `/noutati`, as an archive for 2010–2012 |
| Home: Despre noi, Profil companie, Informaţii de contact | the front page; "Contact" in the menu opens its last section |

## Questions for the owner (gaps marked on the page)

- Which street address and which phone hours should be shown?
- Which of the three e-mail addresses should come first? Is the fax still used?
- Are transport abroad and transport by plane offered now, and with which vehicles?
- Are there newer references, news and photos, and larger originals of the small photos?
- Which partners are current, and which web address should stand beside Special Air Services?
- Should prices, or a way to ask for an offer, be published?

## Choices to check

- The list of hospitals carries the date of its PDF, July 2010.
- Names are written in their usual form: Allgemeines Krankenhaus, Robert Janker Klinik, INI Hannover, Istanbul, Bologna, Compay Segundo, Massive Attack, Ghost Rider 2.
- Services, date and price: visitors are asked to phone first, on every page.
- Not carried over: explanations of forms E 112 and E 126, the city map, the patient protection link, press and newsletter links, the film clip, posters of films and concerts.
- cnas.ro and monitoruloficial.ro refuse robots, so those links were not opened. The link to parlament.ro is left out.
- News items say "announced": the source texts were written before the events.

## For the next site

- The logo was traced from the 5019 px copy inside the PDF "Participări filmări" (`pdfimages -j`). Rings and stripes are drawn as shapes, only the letters and the star come from `potrace`.
- Four photos (`media/1` to `4`) are resized copies; the others are linked at their published 200 or 350 px and never enlarged.
- `hero.image` puts the title on a panel over the empty corner of a wide photo (`src/components/Hero.tsx`).
- `src/data/site.ts` stops the build when a link points at a missing page or `#section`.
- `SiteMenu.tsx` has one change: a link to a section of the front page is not marked as current there.
