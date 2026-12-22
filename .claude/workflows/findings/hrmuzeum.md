# hrmuzeum

Haáz Rezső Múzeum / Muzeul Haáz Rezső, Odorheiu Secuiesc (Harghita). Existing website:
https://www.hrmuzeum.ro, read on 22 December 2026. Hungarian is the main language of the original
and stays at `/`; Romanian is at `/ro` and English at `/en`, because the original has all three.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Kiállítások: Állandó (Bányai János, Tompa László), Időszakos (Tér – Idő, Erdélyi Helikon 100, Márton Áron), Archívum | Same group and headings; one page each. "Minden kiállítás" is the group's own page |
| Események: Aktuális, Archívum | Same. The archive lists every title and links to the original page |
| Állandó képtár: Korunk galéria, Barabás Miklós terem | Same, with the gallery's own page first |
| Borvízmúzeum | Same, no dropdown |
| Tudományos könyvtár: Bemutatkozó, Adatbázis, Online katalógus, Digitális könyvtár | One page with four sections; catalogue, digital library and databases are external links |
| Múzeumpedagógia: Aktuális, Iskoláknak, Archívum | One page with three sections |
| WebShop: Kiemelt ajánlatunk, Folyóiratok, Könyvek | Same group, external links |
| Footer "Információk": A múzeumról, Munkaközösség, Múzeumtörténet, Haáz Rezső, Kiadványok, Gyűjtemények, Kapcsolat, Közérdekű információk | Eighth menu group, "A múzeumról" |
| Footer: Információk (hours and tickets) | The highlighted button, "Nyitvatartás és jegyek" |
| Footer: Oldaltérkép | Left out; the footer repeats the whole menu |
| Home slide: Székelyföld története | Kiadványok, with a link to the book's own site |

Eight items are one more than the usual seven. The header therefore has two rows: name, languages and
hours above, menu below.

## Open placeholders

- Weekend hours from 1 November to 31 January (only Tuesday to Friday is published).
- Hours and prices of the gallery, memorial rooms, reading room and Mineral Water Museum; phone numbers of the last one and of the Tompa room.
- Step-free access, parking, ways to pay.
- A description of a permanent exhibition in the villa, if there is one.
- Which works of the Korunk and Barabás collections are on view now.
- Whether the education session "Semmiből új világ" still runs; price, language and group size.
- Conditions for readers and researchers in the library.

## Where official pages differ

- Library: 76 000 volumes (about page, for 1990) and almost 78 000 (library page). The library page is used.
- Gallery hours: weekdays 9–17 on the Tér – Idő poster, Tuesday to Friday 9–16 in the general winter hours. Both are shown on that exhibition's page.
- Mineral Water Museum: opened in 2009 (its own page) or 2008 (Romanian history page). 2009 is used.
- Baczkamadarasi portrait: 1865 on the picture, 1864 in the painter's autobiography. Both are shown.
- Berlin exhibition of 1927: Transylvanian (Hungarian page) or world (Romanian page) ethnographic exhibition. The Hungarian page is used.
- Period of the Korunk collection: 1960s and 1970s (Hungarian fine art page) or 1950 to 1980 (Romanian and English gallery pages). Each language page names both.
- E-mail: info@ everywhere, contact@ on the public-interest page. info@ is used.

## Texts and translations

- The three exhibition pages and the Mineral Water Museum use the museum's own texts. English for Tér – Idő did not exist; it is a short translation.
- News, collections and parts of the history exist only in Hungarian (some in Romanian). The other languages have short translated summaries, and links say when the target is in Hungarian.
- The museum should read the translated summaries before any real use.

## Where to change what

- Hours, prices, addresses: `content/globals/museum.json`. Current exhibitions: `content/globals/exhibitions.json` plus a page with the same `key` in each language.
- Menus and footer: `content/globals/site.<lang>.json`. Archive titles: `content/globals/archives.json`.
- Fixed words: `src/lib/i18n.ts`. Colours: `src/app/globals.css`.

## For the next site

- Take facts from the page as a visitor sees it, not from its source: strip HTML comments first.
- Follow redirects to the end when checking links, and link to the final address (for example https://adatbank.ro for the Transindex document archive).
- Three languages on the plain-CSS kit: `pagePaths()` and `getPairs()` in `src/data/index.ts` work for any number of languages listed in `LANGS`.
- Seasonal hours with days the museum does not publish: `src/lib/dates.ts` answers "unknown" and never guesses.
- The museum's photo addresses come in fixed sizes (`-500x500.jpg`, `-800x800.jpg`), so linked photos can still have a `srcset`.
- Test the menu in every language at 1024 px: Romanian labels were wider and overflowed while Hungarian passed.
- `crawl.mjs` does not know the English notice and reports every English page as "no unofficial notice".
