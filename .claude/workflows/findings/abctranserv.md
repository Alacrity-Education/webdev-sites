# abctranserv

Redesign prototype for ABC Transerv (SC ABC TRANSERV SRL), gravel and haulage, Buzău.
Source: https://abctranserv.ro/ (Romanian, read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Compania | `/compania` |
| Servicii | `/servicii` |
| Clienti (one client logo) | `/compania#clienti` |
| Produse | `/produse` |
| Contact | `/contact` |
| Footer "Produse" (Pietris, Balast, Nisip, Piatra concasata, Piatra sparta) | Same group in the footer, each linked to its row on `/produse` |
| Footer "Servicii transport" | Same group in the footer; the two aggregate entries share `/servicii#agregate` |
| Footer "Galerie: Camioane" | `/servicii#camioane` |
| Footer "Balastiere", "Locatie" | The address is on `/contact` |
| Footer of the inner pages: "Parc auto" | Placeholder "flota" on `/servicii` |
| Footer of the inner pages: "Beton", "Transport international" | See the questions below |

The original menu is flat, so this one is too.

## Open placeholders

- Prices, minimum quantity, loading place.
- Fleet: number, type and capacity of the trucks; transport rates.
- Opening hours, tax code, trade register number.
- More clients.
- Certificates in force today.

## Choices

- Sizes follow the products page; "piatră spartă 0–63 mm" and "criblură" come from the home page.
- Experience: "mai mult de 15 ani", from the company page, with the year 2012.
- "Refuz de ciur" is used as the full name.
- The map link is an address search.

## Notes for the next site

- The first screen is a drawing: the river sorts to scale, on the road from the logo. `content/globals/sorts.json` holds each drawing's size in millimetres and `--mm` in `globals.css` sets the scale, so all stones stay in proportion.
- Photos are shown at 460 px at most and called illustrative.
- The logo is redrawn from the published 250 px picture; petrol blue comes from the sky of the first photo.
- Six short items and the phone button fit from 1120 px.

## Questions for the company

- Which sizes should be shown for "mărgăritar" and "pietriș"?
- Can the company send photos of its own trucks?
- Does the company offer concrete and international transport?
- How many years of experience should the page give today?
- Which certificates are in force?
