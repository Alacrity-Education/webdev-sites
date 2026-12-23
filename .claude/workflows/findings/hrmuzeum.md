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

## Questions for the museum

- Which weekend hours apply from 1 November to 31 January?
- Which hours and prices apply to the gallery, the memorial rooms, the reading room and the Mineral Water Museum? Which phone numbers have the last one and the Tompa room?
- Is there step-free access and parking, and which ways to pay?
- Is there a description of a permanent exhibition in the villa?
- Which works of the Korunk and Barabás collections are on view now?
- Does the education session "Semmiből új világ" still run, and what are its price, language and group size?
- Which conditions apply to readers and researchers in the library?
- Which hours apply to the gallery during Tér – Idő?
- From which year is the Baczkamadarasi portrait, and which period does the Korunk collection cover?

## Sources used

- Library: the number of volumes comes from the library page.
- Gallery hours: the Tér – Idő page shows the hours from its poster as well as the general winter hours.
- Mineral Water Museum: 2009, from its own page.
- Baczkamadarasi portrait: the page shows 1865, as on the picture, and 1864, as in the painter's autobiography.
- Berlin exhibition of 1927: the Hungarian page is used.
- Korunk collection: each language page names the periods of its sources.
- E-mail: info@.

## Texts and translations

- The three exhibition pages and the Mineral Water Museum use the museum's own texts. The English text for Tér – Idő is our short translation.
- For news, collections and parts of the history, the other languages have short summaries translated from the Hungarian or Romanian text, and links say when the target is in Hungarian.
- The museum should read the translated summaries before any real use.

## Where to change what

- Hours, prices, addresses: `content/globals/museum.json`. Current exhibitions: `content/globals/exhibitions.json` plus a page with the same `key` in each language.
- Menus and footer: `content/globals/site.<lang>.json`. Archive titles: `content/globals/archives.json`.
- Fixed words: `src/lib/i18n.ts`. Colours: `src/app/globals.css`.

## For the next site

- Take facts from the page as a visitor sees it, not from its source: strip HTML comments first.
- Follow redirects to the end when checking links, and link to the final address (for example https://adatbank.ro for the Transindex document archive).
- Three languages on the plain-CSS kit: `pagePaths()` and `getPairs()` in `src/data/index.ts` work for any number of languages listed in `LANGS`.
- Seasonal hours with days that are not known: `src/lib/dates.ts` answers "unknown" and never guesses.
- The museum's photo addresses come in fixed sizes (`-500x500.jpg`, `-800x800.jpg`), so linked photos can still have a `srcset`.
- Test the menu in every language at 1024 px: Romanian labels were wider and overflowed while Hungarian passed.
- `crawl.mjs` does not know the English notice and reports every English page as "no unofficial notice".
