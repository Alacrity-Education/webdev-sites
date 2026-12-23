# cserekert (Cserekert Fogadó, Csíkrákos / Racu, Harghita)

Source: https://www.cserekert.ro/.
Hungarian at `/`, shorter Romanian under `/ro` and English under `/en`, because the original has all three.

## Original menu and where each item went

The Hungarian menu is flat, nine items. The programme page itself has two groups, "Rögzített időpontú" and
"Megrendelhető"; they are the two columns of the only dropdown.

| Original | Here |
| --- | --- |
| Rólunk | `/` |
| Programok, and every programme page | `/programok` and one page each under `/programok/` |
| Gyógynövénygyűjtő Napok, Székely Konyha Nyári Egyetem | `/programok#korabbi`, linked to the official pages |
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

- Prices are the same in all three languages, with their month beside them: the room price of 40 euro is from January 2026.
- Questions for the inn: what is the room price in RON; how many seats does the restaurant have (100 is shown); which e-mail address should guests use (office@ is shown)?
- The New Year programme and its prices disappear from every list after 2 January 2027 (`dates`, `until` in the page files); its own page says that it has ended.
- Is 0740 587 017 the number for conference bookings? It is shown in all three languages.
- Can the Praid salt mine be visited at present? It is left out of the sights until then.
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
