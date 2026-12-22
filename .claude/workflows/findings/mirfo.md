# mirfo

Prototype for MIRFO SRL, Comănești (https://www.mirfo.ro/), read on 22 December 2026.

## Original menu and where each item went

The menu is one flat row without groups, so ours is flat too. Labels and order are kept, with diacritics.

| Original item | Page there | Page here |
| --- | --- | --- |
| Prima pagină | `/index.html` | `/` |
| Utilaje și echipamente | `/about.html` | `/utilaje-si-echipamente` |
| Piese de schimb și de uzură | `/products.html` | `/piese-de-schimb-si-de-uzura` |
| Service | `/service.html` | `/service` |
| Contact | `/contact.html` | `/contact` |

There are no other pages, documents or forms.

## Sources and choices

- The only date on the site is "© 2010" in the footer. The pages say so beside the contact details and beside "peste 10 ani".
- The crusher brands are the firm's "câteva exemple de utilaje". They are shown as a table by brand and type, with a note that they do not show a partnership.
- Contact persons are named as on the official contact page; for their mobile numbers we link there.
- The map link opens the area shown on the official contact page, which has no marker.
- The photos are not captioned on the site. Ours say only what is visible: no places, clients or projects.
- The logo is redrawn as SVG after the published one (letters, stripes, the two red rules). The small crusher picture in it is left out.
- `public/mirfo-og.jpg` is the only changed photo: the first picture with the logo, for sharing. All others are linked.

## Open placeholders

- Models, capacities, data sheets and the list of second-hand machines.
- Prices and delivery times of parts.
- Opening hours.

## For the next site

- `robots.txt` asks for 10 seconds between requests. `crawl.mjs` keeps to that and needs about four minutes for the linked photos.
- The photo cache of the browser tools can be filled from copies already read: file name `sha1(address)`, plus `.json` with `status` and `headers`.
- A photo with a pure white sky can stand on a white page without a frame.
- The menu turns into the phone list below 1240 px here (five items and the phone button).
- An HTML entity such as `&nbsp;` in a line of JSX text after `{value} ` made the build drop the space after the value ("2026de"). Write `{' '}` or a string instead, and read the built text.
