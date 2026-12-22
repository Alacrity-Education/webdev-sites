# culturatraditionalabacau

Centrul Județean pentru Conservarea și Promovarea Culturii Tradiționale Bacău.
Official site: https://culturatraditionalabacau.ro/ (Romanian only). Facts checked on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Instituția (the home page) | group; its text is on `/institutia` („Despre instituție”, first in the panel) and shortened on `/` |
| – Anunțuri | `/anunturi`, with the job notices and salary tables from Noutăți added |
| – Declarații de avere | external link to the official page |
| – Informații | `/informatii` |
| – S.N.A. | `/informatii#sna` |
| Noutăți | `/noutati`: all 50 posts, with a filter by category |
| Proiecte (opened the festival page) | group |
| – Festivalul, Târgul, Alaiul, Salonul, Conexiuni Culturale, Teme de cercetare | one page each, same order and same addresses (the salon without `/noutati/`) |
| Media | `/media` |
| Contact | `/contact`; the form is replaced by e-mail and phone buttons |
| Interes public | `/interes-public` |

The order of the bar is unchanged, so there is no highlighted button.

## Open placeholders

- Dates of the 2027 festival, fair, salon and Conexiuni Culturale; the December 2026 programme of the winter parade
- How groups, craftspeople and town halls apply; the current salon rules (the last published ones are from 2021)
- Closing time from Monday to Thursday
- Specialists by department; deadline and state of each announcement
- The organisation rules approved in 2023; the 2026 budget and purchasing plan
- Where to read or buy the books; authors of the paintings; photographers and years of the photos

## Where official pages disagree

- Closing time Monday to Thursday: 16:00 (internal rules, October 2025) or 16:30 (bulletin, January 2025). The newer one is shown, with a note.
- Festival gala: July (web page, reports) or August (leaflet). July is shown.
- 2024 festival: 13–14 July (article) or 22–23 July (activity report). The article is used, as the more specific one.
- Salon opening: end of March (web page) or April (leaflet).
- Founding decision: no. 39/2004 (rules, bulletin) or no. 40/2004 (leaflet). No. 39 is used.
- Conexiuni Culturale, October 2025: the post says Asău; the project page and the film's own title say Berești-Tazlău. Berești-Tazlău is used.
- Dragobete 2024: 23 or 24 February in the same report. Only the month is shown.

## Notes for the next site

- The film titles hold facts missing from the pages (the 2026 festival dates, names of places). Read them one by one with
  `https://www.youtube.com/oembed?format=json&url=<film address>`.
- `src/site/Embed.tsx` shows a film or map as a plain row and loads YouTube or Google Maps only after a click. Without JavaScript it is a normal link.
- Film stills are not used, because many show pupils. The rows need no picture.
- Photos are linked. WordPress publishes several widths of each photo: `set` in `content/media` lists them for `srcset`.
- `content/pages` is read without subfolders. For a nested address, name the file `a--b.json` and write the slug as `a/b`.
- Before taking screenshots, check the page title: the first port tried was already serving another site.
- To keep to one request a second on the original site, screenshots took linked photos from a local cache filled one at a time.
- `crawl.mjs` asks for linked photos three at a time. For one request a second, run a copy with `l.splice(0, 1)` and a pause before each `fetch`.
- `/noutati` holds all 50 items in the HTML. CSS (`@media (scripting: enabled)`) hides the older ones until the button is pressed, so the page is complete without JavaScript.
