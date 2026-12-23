# msamotors

Source: http://msamotors.ro/, read on 23 December 2026. Romanian only. Code structure taken from imaxim.

## Original menu and where each item went

The original menu is flat, so this one is too.

| Original | Here |
| --- | --- |
| Despre noi (also the home page) | `/despre-noi`; the logo leads to a new home page at `/` |
| Produse | `/produse` |
| Servicii | `/servicii`, one section per service |
| Download (videos) | `/download`, with links to YouTube |
| Contact | `/contact`; phone and e-mail links instead of the form |

## Open placeholders

- Opening hours.
- Prices, duration of a tachograph check, documents to bring.
- Tax number, trade register number, address of the registered office.
- Authorisations of the workshop. The site mentions none, so no page says "authorised".
- Photos of the workshop.

## Choices

- Speed limiters are named only in the text of the home page, with "montaj, verificare și service". They are listed as a service with exactly these words.
- The four dates for smart 2 tachographs come from a notice that the firm published on 18 June 2024. They are shown as published, with that date in the heading and a request to phone above the list.
- The county named in the original presentation text is left out; the address is in Timișoara.
- One of the four videos is no longer available and is not linked. The other three were made by other people, whose channels are named.
- "Calea Buziașului" is today Calea Stan Vidrighin in OpenStreetMap. The map shows both names.
- The photos are WebP copies made for this site, at their own size or smaller.

## For the next site

- WordPress keeps originals beside the small copies in the page. `/wp-json/wp/v2/media?_fields=date,source_url` lists them with upload dates, if robots.txt allows it. The logo was there at 1022 px, good enough to trace.
- `public/diagrama.svg` (tachograph chart) and `public/harta.svg` are generated drawings. When the Overpass service does not answer, `api.openstreetmap.org/api/0.6/map?bbox=` gives the same data for a small area.
- The Overpass typeface sits high in its line: buttons and menu items need about 0.15em more padding above than below.
- A map with `object-fit: cover` cuts labels. Set `object-position`, and look at it at 320, 375 and 1440 px.
