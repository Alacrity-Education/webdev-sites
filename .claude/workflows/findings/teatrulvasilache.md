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
| Tur virtual (only in some inner menus) | Not carried over, see the questions |

## Questions for the theatre

- What are the next performance dates?
- What are the price list, reductions and terms for school groups?
- What is the number of seats, and is there access with a wheelchair or pram, and parking?
- What are the manager's public hours, the programmes and strategic plan, and the list of public documents?
- Can the theatre send presentations for Tigrișorul Pietrek, Povestiri de buzunar, Rățușca cea urâtă, Rămășagul lui Păcală, Fram, Tom Degețel and Scufița Roșie?
- Can it send the poster and cast of „Hoțomanii acrobați”?
- Can it confirm the team photos of Andrei Iurescu and Andrei Bordianu?
- Should Ioana Buta be on the team page?
- Is the virtual tour wanted?

## Sources used

- Facebook: the address on the home page.
- „Elefănțelul curios”: cast from the December 2026 announcement.
- March 2026 programme: the year of the poster, 2026.
- „Fram, ursul polar”: author Cezar Petrescu, as on the poster. Director from the history page and poster.
- Founding: 1 May 1953 (history page); the bulletin cites Decision 153/1953. Both are shown, each on its own page.
- The list of directors is copied as published.
- The current manager's second term is shown as "din 2017".
- E-mail: the bulletin's `secretariat@` is the main one here.
- Team photos follow the captions.

## How this branch is built

Plain React and one stylesheet; the template's blocks and CMS configuration are gone. `npx tsc --noEmit` gives 0 errors.

| To change | Edit |
| --- | --- |
| A show | `content/shows/<slug>.json`. `min` and `max` drive the age filter; `sessions` are `{date, time}` |
| Menu, footer columns, phone, tickets, Facebook | `src/site/nav.ts` |
| History lists | `src/app/istoric/data.ts` |
| Page text | `src/app/<page>/page.tsx` |
| Colours | top of `src/app/globals.css`: pink from the theatre's facade, yellow from the masks in the logo |

## Dates to follow

- `/anunturi`: the marketing post closes on 29 December 2026 and its results are due by 21 January 2027.
- `/`, `/noutati` and the show pages say what was published on 22 December 2026.

## Useful for the next site

- Open the newest PDF announcements: deadlines are given there.

- Posters: 23 are changed copies (cropped partner and contact strips, resized, or converted from CMYK). 12 are linked.
- CMYK posters need a real colour profile (`FOGRA39L_coated.icc` to `sRGB.icc`, both in texlive), not `-colorspace sRGB`.
- Mixed poster shapes in one card size: `bg` in the media file shows the poster whole on its own edge colour.
- A print poster can hold the logo large: this one was cut out of a 3508 px poster.
- Age filter through the address (`/spectacole#varsta-5`): menu links open it, and the page works without JavaScript.
- Romanian numbers from 20 up take "de": "22 de spectacole".
- `menu-test.mjs` can time out while many builds run. Run it again before looking for a fault.

## Links

- The link to the interview with Marcela Motoc goes to the official news page.

## Fixes after the independent check, 22 December 2026

- "Peste 238 de premiere" (p. 1), the order "Meritul Cultural" (p. 2) and 25.705 paying spectators (p. 29) come from the scanned 2025 activity report. `/istoric` links it beside each of them, with the printed page number; the home page names its two sources.
- The note about the next date gives the date of the check and is in the past tense, so it does not become false.
