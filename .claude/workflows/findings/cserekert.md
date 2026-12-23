# cserekert (Cserekert Fogadó, Csíkrákos / Racu, Harghita)

Source: https://www.cserekert.ro/, read on 22 December 2026. No robots.txt (404), no terms page, no reuse notice.
Hungarian at `/`, shorter Romanian under `/ro` and English under `/en`, because the original has all three.

## Original menu and where each item went

The Hungarian menu is flat, nine items. The programme page itself has two groups, "Rögzített időpontú" and
"Megrendelhető"; they are the two columns of the only dropdown.

| Original | Here |
| --- | --- |
| Rólunk | `/` |
| Programok, and every programme page | `/programok` and one page each under `/programok/` |
| Gyógynövénygyűjtő Napok, Székely Konyha Nyári Egyetem (detail pages say 2017) | `/programok#korabbi`, linked to the official pages |
| Elszállásolás, Pünkösdi Búcsú | `/szallas`, prices at `#arak` |
| Családi vendégházak | table at `/szallas#csaladi`; the descriptions stay on the official page |
| Várpataki Erdei Ház (menu of one page only) | `/szallas#varpatak` |
| Veronika terem | `/veronika-terem` |
| Elérhetőség | `/elerhetoseg` |
| Foglalás | `/foglalas`, the highlighted button; links to the inn's own form |
| Érdekességek, Cserei Mihály | `/erdekessegek` |
| Képgaléria | `/kepgaleria`, with a link to all albums |
| Vendégkönyv, Facebook, rakos.ro | footer, "További oldalak" |
| Side buttons (Ebéd, Svédasztal) | boards and cards on the home page, programme pages |

Romanian and English keep their own menus. Programme pages without a translation lead to the programme list of the other language.

## Choices

- Prices in Romanian and English are those of the Hungarian pages, which are newer. Each page gives its source and date (`Last-Modified`).
- Room price 40 euro (January 2026), not 200 RON (January 2025). Restaurant 100 places (Hungarian, 2025), not 120.
- New Year dates from `prog0.htm` (September 2026), not from the older list.
- Conference bookings: 0740 587 017, from the Romanian conference page; the Hungarian page names no number.
- The Praid salt mine stands on the original list of sights. It is left out: whether it can be visited has to be confirmed first.
- Two houses named in the list but without data are left out of the table.
- The logo is a signpost that really stands on the roof. It is traced from the published GIFs, and the four boards on the home page repeat it.

## Open placeholders

Restaurant opening hours; check-in and check-out; parking, wifi, pets, payment; prices of the hall and of the buffet;
2027 dates for Easter and Pentecost; whether the forest house is let at present; company data.

## For the next site

- Old static sites: `Last-Modified` dates every page, and shows which language version is newest.
- Strip HTML comments before extracting text, so that only what visitors see is copied.
- Three languages: one flat `content/pages/` with `lang`, `key` (same page in another language) and `parent` (nearest one) is
  simpler than `{hu, ro, en}` objects when the languages have different pages. See `src/data/site.ts`.
- A first screen split "42 % text, 58 % photo", with the text aligned to the page margin, leaves less room for the title the wider
  the screen gets: from 1500 px it broke inside a word. No page overflowed, so the tools passed. Look at the title at 1600, 1920 and 2560 px.
- A dropdown with groups of uneven length: give each group its grid column (`site-menu.css`), and open it once at 1280 x 500.
- `src/components/EventTime.tsx`: "starts in n days", "running", "ended", in Romanian time, in three languages.
