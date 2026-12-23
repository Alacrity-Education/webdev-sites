# muzeultecuci: findings

Site: https://muzeultecuci.webdev.alacrity.ro, branch `site/muzeultecuci`. Source: https://evmuzealetecuci.wordpress.com, read on 22 December 2026. 18 pages, 12 activity pages and the 404 page. Romanian only, like the original.

## Menu

The original has ten items and no groups. The four year items became one group, so the bar has six items and a button.

| Original | Here |
| --- | --- |
| Acasă / Home (donation act, portrait, 1941 article) | Logo and footer → `/`; the act and the article → `/istoric/actul-de-donatiune` |
| Istoric (12 posts) | Istoric, dropdown: `/istoric`, `/istoric/actul-de-donatiune`, `/istoric/fondatori`, `/colectii` (new), `/istoric/calendar`, `/istoric/tur-virtual` |
| Muzeul în presă | Same label → `/presa`, all 38 articles as external links |
| Publicații On-line | Same label → `/publicatii`, PDFs on the official site |
| Informații publice/ Anunțuri | Informații publice → `/informatii-publice`; the 2026 fees are a table on `/vizitare#taxe` |
| Contact | Same label → `/contact`; hours also on `/vizitare` |
| 2010-2015, 2015-2020, 2021-2025, 2026 | Activitate, dropdown, newest first: `/activitate` (2026), then one archive page per period; every post is a link to the official site |
| Not in the original | `/activitate/exponatul-lunii`, `/activitate/programe`, `/vizitare` (button) |

## Where to change what

| To change | Edit |
| --- | --- |
| Hours by season, address, phone, fees | `content/globals/museum.json`, the only copy |
| Menu and footer columns | `content/globals/header.json` |
| A page | `content/pages/<slug with / as -->.json` |
| An activity page | `content/events/<date>-<slug>.json` |
| Colours, type, layout | `src/app/globals.css` |
| Blocks, page header, cards | `src/muzeu/Blocks.tsx`, `src/muzeu/ui.tsx`; shapes in `src/muzeu/types.ts` |

## Questions for the museum

- What are the hours on public holidays? On those days "open now" asks the visitor to call.
- When does the exhibition „În semn de onoare” close, what is the December 2026 exhibit of the month, and which events are coming up?
- Are there guided tours, step-free access and parking?
- How should the rooms of the permanent exhibitions be described?
- Can the museum send photographs of the EGO car and of the Dionysos jug, and the file of the brochure „Centenarul marilor victorii”? Its card links to the post.
- Who are the contact persons by subject, what are the budget and cultural plan, how does one join the programmes, and what is the calendar?
- In which year was the EGO car donated, on which day did Teodor Cincu die, and on which day did the town council decide to found the museum?

## Sources used

- The 2025 total of events and the earlier comparison period are not shown.
- EGO car: the date 25 April 1985; the film „Restul e tăcere”, the title used in the press.
- Restoration: 2007–2013, from the history page.
- Mihail Dimitriu: "grefier", from the article about Solomon.
- Teodor Cincu's death: 4 June 1941, from the 2026 calendar.
- The town council's decision to found the museum: 3 August 1934, from the history page, which quotes its number.
- Movila Călugărița: the article.
- The clay bear from Mândrești belongs to the village school's collection.

## For the next site

- WordPress.com makes smaller copies on request: `?w=960` on the original's address. `Picture` in `src/muzeu/ui.tsx` builds a `srcset` from that, so camera files of 6 MB and panoramas of 30 MB can be linked without a copy in git. PNG photos stay heavy: set `max` in the media file.
- `whole: true` in a media file shows posters and objects uncropped; `focus` sets the visible part of the others.
- Category pages list 15 posts each, at `/category/<name>/page/2/`. Titles there are enough for a complete archive page. Normalise them with NFKC first: some use mathematical bold letters.
- Hours that change by season: `dates.ts` here has `seasons` instead of one week.
- Changed copies in git: `public/images/fatada-alb.webp` (the museum's line drawing, in white), `public/images/social.webp`, `public/favicon.ico`, `public/apple-touch-icon.png`.
- Activities with photos of children are links without a picture. Read a post before reusing its text: no pupils' names.

## Fixes after the independent check, 22 December 2026

- Titles on `/presa` and `/activitate/2015-2020` are written with ș and ț (comma below); addresses are unchanged.
- "Peste 58.000 de piese" links to the museum's article of 15 December 2026.
