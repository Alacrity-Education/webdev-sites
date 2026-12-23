# muzeuvaslui: Muzeul Județean „Ștefan cel Mare” Vaslui

Source: https://muzeu-vaslui.ro (Romanian only). Read on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | Group „Acasă”: `/` |
| Acasa › Integritate institutionala | `/documente-publice#integritate`, links to the official PDFs |
| Acasa › Istoria muzeului | `/istoria-muzeului` |
| Acasa › Documente publice | `/documente-publice`, links to the official files |
| Acasa › Exponatul lunii | `/exponatul-lunii`: the four of 2021 shown, 2020 linked, older ones through the official list |
| Evenimente | `/evenimente`, six events with their own page |
| Evenimente › Lista activitati 2019 | external link |
| Evenimente › Anunturi importante | `/evenimente#comunicate` |
| Galerie foto | `/galerie-foto`: seven exhibition photos, the 13 albums as external links |
| Sectii › seven sections | `/sectii` and `/sectii/<same slug>` |
| Sectii › Publicatii, Tur virtual | `/publicatii`, `/tur-virtual` |
| Concurs, Contact, Achiziții publice | pages with the same names |
| Button „Taxe și tarife” on the home page | highlighted button „Program și tarife”, `/program-si-tarife` |

Added: `/muzeul-in-judet` (Casa Memorială „Emil Racoviță” and the exhibition at Mănăstirea Florești), under Secții.
Left out: login, sign-up, newsletter, search, the home page figures and the partner logos.

## Questions for the museum

- What are the holiday hours and the ticket office hours?
- Which tariffs apply now (source used: the annex to Hotărârea nr. 83/2023), and what about accessibility, parking and group booking?
- What are the audience hours?
- Casa „Emil Racoviță”: when does it reopen, with which hours and price? Mănăstirea Florești: hours, price and phone?
- Can the museum send a photo for the section Tezaur, numismatică, medalistică, and the yearbooks after 2013 with prices and where to get them?
- Which events are coming up?
- In which year was the exhibition renewed, and how many works came from donations?

## Sources used

- E-mail: contact@muzeu-vaslui.ro, from the contact page and the December 2026 notice.
- Logo: the equestrian emblem of the site.

## For the next site

- The one motif is the façade's vertical fins, in CSS only (`.fins`).
- The emblem was traced from the 255 px logo at a 72% threshold, with the ring redrawn as a true circle.
- One photo is a resized copy (`public/images/20-*`); the others are linked.
- The share picture (`public/og.jpg`, 1200 x 630) is typographic: emblem, name, fins. Every page uses it.
- To look at pages without asking the source server for its photos each time, answer those addresses from local copies with Playwright's `page.route`.
- Check the `<title>` before trusting a screenshot: on a shared machine the port may already serve another site.
- `menu-test.mjs` waits for every photo to load; run it on a page without linked photos.
- Linked photos have a neutral background (`main img`), so a photo that has not loaded keeps a visible place.
- To run the menu and contrast tests without loading linked photos, start the browser with `--host-resolver-rules="MAP <site> 127.0.0.1:9"`.
