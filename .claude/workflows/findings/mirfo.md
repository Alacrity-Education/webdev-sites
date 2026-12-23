# mirfo

Prototype for MIRFO SRL, Comănești (https://www.mirfo.ro/).

## Original menu and where each item went

The menu is one flat row without groups, so ours is flat too. Labels and order are kept.

| Original item | Page there | Page here |
| --- | --- | --- |
| Prima pagină | `/index.html` | `/` |
| Utilaje și echipamente | `/about.html` | `/utilaje-si-echipamente` |
| Piese de schimb și de uzură | `/products.html` | `/piese-de-schimb-si-de-uzura` |
| Service | `/service.html` | `/service` |
| Contact | `/contact.html` | `/contact` |

## Sources and choices

- The crusher brands are the firm's "câteva exemple de utilaje". They are shown as a table by brand and type, with a note that they do not show a partnership.
- Contact persons are named with their roles; the official contact page is linked.
- The map link opens the industrial area.
- Photo captions say what is visible.
- The logo is redrawn as SVG after the published one (letters, stripes, the two red rules). The small crusher picture in it is left out.
- `public/mirfo-og.jpg` is the only changed photo: the first picture with the logo, for sharing. All others are linked.

## Questions for the company

- How many years of experience should the page give?
- Where exactly is the entrance?
- Which works, places and clients may be named?
- Which models, capacities, data sheets and second-hand machines should be listed?
- What are the prices and delivery times of parts?
- Which opening hours apply?

## For the next site

- `robots.txt` asks for 10 seconds between requests. `crawl.mjs` keeps to that and needs about four minutes for the linked photos.
- The photo cache of the browser tools can be filled from copies already read: file name `sha1(address)`, plus `.json` with `status` and `headers`.
- A photo with a pure white sky can stand on a white page without a frame.
- The menu turns into the phone list below 1240 px here (five items and the phone button).
- An HTML entity such as `&nbsp;` in a line of JSX text after `{value} ` made the build drop the space after the value ("2026de"). Write `{' '}` or a string instead, and read the built text.
