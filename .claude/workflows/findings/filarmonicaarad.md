# filarmonicaarad: findings

Site: https://filarmonicaarad.webdev.alacrity.ro, branch `site/filarmonicaarad`. Official site: https://www.filarmonicaarad.ro (read on 22 December 2026).

Built from the structure of `site/filarmonicams`: own `src/` and plain CSS instead of the CMS template. Romanian at `/`, English at `/en` (the official site has an English version too). Addresses follow the official ones, for example `/despre-noi/istoric` and `/informatii-publice/rezervare-spatii`.

## What to change for what

| Change | File |
| --- | --- |
| A concert | `content/concerts/<date>-<name>.json`, one file each |
| Date the programme was read | `READ_ON` in `src/site/concerts.ts` |
| Months named in the page lead | `src/views/Events.tsx`, `DESC.events` in `src/site/render.tsx` |
| Concerts of December 2026, linked to the official pages | `content/past.json` |
| Prices, subscriptions, reductions | `src/views/Tickets.tsx`; the short list on the home page is in `src/views/Home.tsx` |
| Box office hours | `BoxOffice` in `src/components/Parts.tsx` |
| Musicians and staff, conductors, history | `content/people.json`, `content/conductors.json`, `content/history.json` |
| Notices, articles, documents | `content/news.json`, `content/info.json`, `Careers` in `src/views/About.tsx` |
| Menu and footer | `src/site/menu.ts` |
| Colours and type | `src/app/globals.css`, tokens at the top |

## Menu

| Original item | Here |
| --- | --- |
| Logo, Acasă | logo; "Acasă" in the footer |
| **Despre noi**, with six pages in its own side menu: Istoric, Orchestră, Corul, Conducere, Dirijori, Cariere | dropdown with the same six pages |
| Evenimente (header), "Concerte și bilete" (footer): Calendar evenimente, Orar casierie, Bilete | dropdown "Evenimente": Calendar evenimente, Bilete și abonamente, Orar casierie, Harta sălii |
| Event filters Festivaluri, Concursuri | in the same dropdown, linked to the official listings |
| Noutăți | `/articole` |
| Proiecte culturale | `/proiecte-culturale`, one card per festival edition |
| Educație (footer; header in the English version) | top level |
| **Informații publice**: Rezervare spații | dropdown: Anunțuri și documente, Rezervare spații, Declarații |
| Declarații de avere / de interese (footer) | in that dropdown, linked to the official page |
| Contact | `/contact`; the petition form is linked, not copied |
| Politica de confidențialitate, Politica de cookies, Facebook, Primăria Arad | footer links |
| Language switch | RO / EN, leads to the same page |

"Bilete" is the one highlighted button.

## Official pages that differ

- New Year's Concert: two listings name Erkel Ferenc; both event pages name Brahms and Dvořák. The event pages are used.
- "Caprichos latinos": one sentence says 2026; title, date and ticket link say 2027.
- Corso Simfonic: "Remus Grama" in the credits, "Remus Gama" once in the text. "Grama" is used.
- Robert Daniel Rădoiaș: list page "activând aici prima dată în 2004", biography "din anul 2007". The biography is used.
- The English pages give other ticket prices, history dates and founding texts than the Romanian ones. The English here is translated from the Romanian pages.
- Names of staff keep the official order (family name first). Capitals were made even, and "Gheorghiiță" was written "Gheorghiță".

## Open placeholders

- The season the subscriptions cover and when they go on sale.
- Box office hours on public holidays; office hours; parking and public transport.
- Step-free access to the building and the hall.
- Hire fee and capacity of the concert hall. No bank account is shown: payment follows the invoice.
- Works of the New Year's Concert (only composers are published).
- Next festivals and cultural projects; dates of the next educational concerts and how a class books.
- A colour photograph of the hall and one of the building today.
- English translations need the owner's check.

## Images

- Linked from the official site in the sizes WordPress already made: `-300x200`, `-768x512`, `-1024x683` for concert pictures, `-300x300` for portraits. No heavy originals are loaded. `apostolescu-george-site` exists only in full size (`ONE_SIZE` in `src/components/Img.tsx`).
- Changed copies in `public/`: the hall photograph (lightened, toned; a crop for phones), the portrait of Cristian Neagu (cropped to him alone), the logo in two colours, its flourish, the favicon.
- Not used: the three pictures on the Educație page and the header picture with children.

## For the next site

- Look for `srcset` in the official pages before making smaller copies: WordPress sites usually have them.
- A very dark background photo can hold a good picture. Try `magick in.jpg -level 8%,40% -gamma 1.25` before giving up on it.
- File names on the official site may use decomposed letters (s + U+0326). Copying the visible name gives a 404: copy the bytes of the `href` and percent-encode them. Request the documents you link, not only the pages.
- `crawl.mjs` asks for linked photos three at a time and does not know the English notice. A copy with one request per second and "Unofficial website" in the pattern was used here.
- Concerts given twice can have a page for each evening, with its own ticket link (7 and 8 January). Go through the listing pages, not only the calendar.

- Romanian texts here contain an invisible word joiner (U+2060) after the hyphen in "Scrieți-ne", "într-o" and similar words. Searching for them needs the joiner too.
- `contrast.mjs` reads only the pages linked from `/`. Pass the English paths as arguments.

## Checks done

54 pages, no broken links, sections or pictures; every linked official page and document answers. Menu test in both languages at 1440, 1024 and 375 px. No sideways scroll from 320 to 1920 px. Text contrast. "Next concert" tested with the clock at 7 January, 24 February and 10 March 2027. Ticket links on bilete.ro are copied from the official event pages and were not opened.

Second check, 22 December 2026: names and roles, prices, box office hours, all twelve concerts (text, poster, ticket link), history and biographies were compared again with the official pages. Changed: subscription prices at 320 px, contrast of the title over the hall photograph, full dates for past concerts, the marked placeholder of the New Year's Concert, and the wording about recruitment on "Cariere".
