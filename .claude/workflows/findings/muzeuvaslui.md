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
Left out: login, sign-up, newsletter, search, the undated home page figures and the partner logos.

## Open placeholders

- Holiday hours; ticket office hours for 2026.
- Any tariff newer than the annex to Hotărârea nr. 83/2023; accessibility, parking, group booking.
- Audience hours.
- Casa „Emil Racoviță”: reopening date, hours, price. Mănăstirea Florești: hours, price, phone.
- A photo for the section Tezaur, numismatică, medalistică.
- Yearbooks after 2013, prices, where to buy or download.
- Upcoming events: none published.

## Official pages that disagree

- Audience hours: contact page 10:00–12:00, site header 11:00–15:00, both Tuesday and Thursday. Both are on `/contact`.
- E-mail: the contact page and the December 2026 notice give contact@muzeu-vaslui.ro, used here; the header gives a Yahoo address.
- Logo: the site uses the equestrian emblem, used here; the December 2026 letterhead has another mark, drawn from the façade.
- Exhibition renewed „din anul 2018”, while the 2019 activity list dates the reopening to 10 January 2019.
- Art collection: 170 works credited to donations from 1996–2007, with 70 works given in 1987 on the same page.

## For the next site

- The one motif is the façade's vertical fins, in CSS only (`.fins`).
- The emblem was traced from the 255 px logo at a 72% threshold, with the ring redrawn as a true circle.
- One photo is a resized copy (`public/images/20-*`); the others are linked.
- To look at pages without asking the source server for its photos each time, answer those addresses from local copies with Playwright's `page.route`.
- Check the `<title>` before trusting a screenshot: on a shared machine the port may already serve another site.
- `menu-test.mjs` waits for every photo to load; run it on a page without linked photos.
- Linked photos have a neutral background (`main img`), so a photo that has not loaded keeps a visible place.
- To run the menu and contrast tests without loading linked photos, start the browser with `--host-resolver-rules="MAP <site> 127.0.0.1:9"`.
