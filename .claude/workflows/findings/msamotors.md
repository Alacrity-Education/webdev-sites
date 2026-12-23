# msamotors

Source: http://msamotors.ro/. Romanian only. Code structure taken from imaxim.

## Original menu and where each item went

The original menu is flat, so this one is too.

| Original | Here |
| --- | --- |
| Despre noi (also the home page) | `/despre-noi`; the logo leads to a new home page at `/` |
| Produse | `/produse` |
| Servicii | `/servicii`, one section per service |
| Download (videos) | `/download`, with links to YouTube |
| Contact | `/contact`: phone and e-mail links |

## Questions for the firm

- Opening hours?
- Prices, duration of a tachograph check, documents to bring?
- Tax number, trade register number, registered office?
- Which authorisations does the workshop have? The pages claim none until then.
- Can you send photographs of the workshop?

## Choices

- Speed limiters are listed with the firm's words: "montaj, verificare și service".
- The four smart 2 dates are shown with their publication month, June 2024, and a request to phone.
- The pages ask visitors to phone before coming and do not mention appointments.
- The three linked videos were made by other people, whose channels are named.
- The map shows both street names, Calea Buziașului and Calea Stan Vidrighin.
- The photos are WebP copies made for this site, at their own size or smaller.

## For the next site

- WordPress keeps originals beside the small copies in the page. `/wp-json/wp/v2/media?_fields=date,source_url` lists them with upload dates, if robots.txt allows it. The logo was there at 1022 px, good enough to trace.
- `public/diagrama.svg` (tachograph chart) and `public/harta.svg` are generated drawings. When the Overpass service does not answer, `api.openstreetmap.org/api/0.6/map?bbox=` gives the same data for a small area.
- The Overpass typeface sits high in its line: buttons and menu items need about 0.15em more padding above than below.
- A map with `object-fit: cover` cuts labels. Set `object-position`, and look at it at 320, 375 and 1440 px.
