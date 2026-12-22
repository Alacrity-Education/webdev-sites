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

## Open placeholders

- Hours on public holidays. On those days "open now" asks the visitor to call.
- Closing date of the exhibition „În semn de onoare”, the December 2026 exhibit of the month, upcoming events: none published on 22 December 2026.
- Guided tours, step-free access, parking.
- Description of the rooms of the permanent exhibitions.
- Photographs of the EGO car and of the Dionysos jug.
- Contact persons by subject; budget and cultural plan after 2022; how to join the programmes; calendar for August to December.
- The file of the brochure „Centenarul marilor victorii”: its card links to the post.

## Differences between official pages

- 2025: 50 events in total, but the kinds listed add up to 49. The total is not shown here.
- The earlier comparison period is called both 2015–2019 and 2015–2020. Not shown here.
- EGO car: donated on 25 April 1985 in one article, in 1986 in another. The exact date is used. The film is „Restul e tăcere” in the press and „Și totul e tăcere” on the history page; the press title is used.
- Restoration: 2007–2013 on the history page; a press article links the renewal with 2015. The history page is used.
- Mihail Dimitriu: court clerk („grefier”) in the article about Solomon, secretary of the bar in the 1941 article. The first is used.
- Teodor Cincu's death: 4 June 1941 in the 2026 calendar, 5 June 1941 in an article from 2022. The newer page is used.
- The town council's decision to found the museum: 3 August 1934 on the history page, 4 August in a press release from 2024. The history page quotes the decision's number, so it is used.
- Movila Călugărița: the article counts four graves, one of them double; the poster shown on the same page says five. The article is used.
- Museum's present name: on the council's agenda in August 2014, in use from 2015. Both are on the history page.
- The clay bear from Mândrești was an exhibit of the month, but belongs to the village school's collection.

## For the next site

- WordPress.com makes smaller copies on request: `?w=960` on the original's address. `Picture` in `src/muzeu/ui.tsx` builds a `srcset` from that, so camera files of 6 MB and panoramas of 30 MB can be linked without a copy in git. PNG photos stay heavy: set `max` in the media file.
- `whole: true` in a media file shows posters and objects uncropped; `focus` sets the visible part of the others.
- Category pages list 15 posts each, at `/category/<name>/page/2/`. Titles there are enough for a complete archive page. Normalise them with NFKC first: some use mathematical bold letters.
- Hours that change by season: `dates.ts` here has `seasons` instead of one week.
- Changed copies in git: `public/images/fatada-alb.webp` (the museum's line drawing, in white), `public/images/social.webp`, `public/favicon.ico`, `public/apple-touch-icon.png`.
- Most photos of school activities show children, so those activities are links without a picture. Some posts name pupils: read the text before reusing it.

## Fixes after the independent check, 22 December 2026

- Titles copied from the official site on `/presa` and `/activitate/2015-2020` had ş and ţ with a cedilla. They now have ș and ț; addresses are unchanged.
- "Peste 58.000 de piese" links to the museum's article of 15 December 2026.
- Teodor Cincu's death (4 or 5 June 1941) and the founding decision (3 or 4 August 1934): the page now names the source used and the one that differs.
