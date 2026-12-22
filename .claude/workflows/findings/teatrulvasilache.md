# teatrulvasilache: findings

Site: Teatrul pentru Copii și Tineret „Vasilache”, Botoșani. Romanian only, 11 pages and 36 shows.
Source: https://teatrulvasilache.ro , read on 22 December 2026.

## Original menu and where each item went

The original is one flat row of image buttons. Order and labels are kept. Pages it links from inside another page became dropdowns.

| Original | Here |
| --- | --- |
| Cumpără Bilet (Entertix) | Highlighted button "Cumpără bilet": `/bilete`, with the Entertix button first, then the ticket desk hours |
| Buletin informativ | `/buletin-informativ` |
| Noutăți | Noutăți > `/noutati` |
| Noutăți > Scurt istoric | Noutăți > `/istoric` |
| Echipa (two pages) | `/echipa`, one page |
| Spectacole (three gallery pages, 35 show pages) | `/spectacole` with an age filter, `/spectacole/<slug>` |
| Anunțuri | Anunțuri > `/anunturi`; competition results and older years link to the official page |
| Anunțuri > Financiar | Anunțuri > `/financiar`; wealth and interest declarations stay on the official page |
| Contact | `/contact` |
| Parteneri media (logo rows) | Text list on `/contact` |
| Tur virtual (only in some inner menus) | Left out, see "Open" |

## Placeholders

- Next performance dates: nothing after 17 December 2026 is published.
- Price list, reductions and terms for school groups. Only "20 lei" is published, for the shows of March and December 2026.
- Number of seats, access with a wheelchair or pram, parking.
- The manager's public hours; programmes and strategic plan; list of public documents.
- Presentation text for seven shows: Tigrișorul Pietrek, Povestiri de buzunar, Rățușca cea urâtă, Rămășagul lui Păcală, Fram, Tom Degețel, Scufița Roșie have only credits.
- Poster and cast of „Hoțomanii acrobați” (known only from the 2025 activity report).

## Choices between official pages

- Facebook: the address on the home page is used; the inner pages have another one.
- „Elefănțelul curios”: cast from the December 2026 announcement, not from the show page.
- March 2026 programme: one line of the text says 2025; the poster says 2026, and the weekdays fit 2026.
- „Fram, ursul polar”: author Cezar Petrescu, as on the poster; the history page has another first name. Director from the history page and poster.
- Founding: 1 May 1953 (history page); the bulletin cites Decision 153/1953. Both are shown, each on its own page.
- The first director is listed from 1952, before the founding date. Copied as published.
- The current manager's second term is shown as "din 2017".
- Two e-mail addresses are in use; the bulletin's (`secretariat@`) is the main one here.
- Team photos follow the captions. For Andrei Iurescu and Andrei Bordianu the file names say something else: ask the theatre.
- Ioana Buta is in the casts but not on the team page.

## How this branch is built

Plain React and one stylesheet; the template's blocks and CMS configuration are gone. `npx tsc --noEmit` gives 0 errors.

| To change | Edit |
| --- | --- |
| A show | `content/shows/<slug>.json`. `min` and `max` drive the age filter; `sessions` are `{date, time}` |
| Menu, footer columns, phone, tickets, Facebook | `src/site/nav.ts` |
| History lists | `src/app/istoric/data.ts` |
| Page text | `src/app/<page>/page.tsx` |
| Colours | top of `src/app/globals.css`: pink from the theatre's facade, yellow from the masks in the logo |

## Goes out of date

- `/anunturi`: the marketing post closes on 29 December 2026 and its results are due by 21 January 2027.
- `/`, `/noutati` and the show pages say what was published on 22 December 2026.

## Useful for the next site

- Open the newest PDF announcements: this one had an application deadline a week away that the web page did not mention.

- Posters: 23 are changed copies (cropped partner strip and reservation mobile, resized, or converted from CMYK). 12 are linked.
- CMYK posters need a real colour profile (`FOGRA39L_coated.icc` to `sRGB.icc`, both in texlive), not `-colorspace sRGB`.
- Mixed poster shapes in one card size: `bg` in the media file shows the poster whole on its own edge colour.
- A logo too small on the website may be large on a print poster: this one was cut out of a 3508 px poster.
- Age filter through the address (`/spectacole#varsta-5`): menu links open it, and the page works without JavaScript.
- Romanian numbers from 20 up take "de": "22 de spectacole".
- `menu-test.mjs` can time out while many builds run. Run it again before looking for a fault.

## Open

- The virtual tour is not linked; the theatre can say whether it is still wanted.
- Link to the interview with Marcela Motoc goes to the official news page, which has the excerpt.

## Fixes after the independent check, 22 December 2026

- "Peste 238 de premiere" (p. 1), the order "Meritul Cultural" (p. 2) and 25.705 paying spectators (p. 29) come from the scanned 2025 activity report. `/istoric` links it beside each of them, with the printed page number; the home page names its two sources.
- "La 22 decembrie 2026 nu era publicată o dată următoare" stays: it gives the date of the check and is in the past tense, so it does not become false.
