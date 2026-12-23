# abctranserv

Redesign prototype for ABC Transerv (SC ABC TRANSERV SRL), gravel and haulage, Buzău.
Source: https://abctranserv.ro/ (Romanian, read on 23 December 2026). The pages carry the year 2012.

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
| Footer "Balastiere", "Locatie" | Not brought over as entries: no text or photos of their own. The address is on `/contact` |
| Footer of the inner pages: "Parc auto" | Placeholder "flota" on `/servicii` |
| Footer of the inner pages: "Beton", "Transport international" | Not claimed here, see below |

The original menu is flat, so this one is too.

## Open placeholders

- Prices, minimum quantity, loading place.
- Fleet: number, type and capacity of the trucks; transport rates.
- Opening hours, tax code, trade register number.
- More clients.
- Current certificates: the published ones are for ISO 9001:2008, ISO 14001:2005 and OHSAS 18001:2008.

## Sources and choices

- Sizes: the products page and the home page differ for "mărgăritar" (7–16 or 3–7 mm) and "pietriș" (16–31 or 7–16 mm). The products page is used, because it is the full list. "Piatră spartă 0–63 mm" and "criblură" stand only on the home page.
- Experience: "peste 10 ani" in the home page description, "mai mult de 15 ani" on the company page. The second is used, with the year 2012.
- "Refuz" on the products page is "refuz de ciur" on the home page; the full name is used.
- International transport and concrete appear only as footer words or keywords, without any text. Not claimed here.
- The map link is an address search; there is no confirmed point.
- The Facebook page linked on the original was not checked and is not linked.

## Notes for the next site

- The linked photos are 460 px wide. The first screen is therefore a drawing: the river sorts to scale, on the road from the logo. `content/globals/sorts.json` holds each drawing's size in millimetres and `--mm` in `globals.css` sets the scale, so all stones stay in proportion.
- Photos are shown at 460 px at most and called illustrative, because they show truck makers' vehicles.
- The logo is redrawn from the published 250 px picture; petrol blue comes from the sky of the first photo.
- Six short items and the phone button fit from 1120 px.

## Questions for the company

- Which sizes do "mărgăritar" (7–16 or 3–7 mm) and "pietriș" (16–31 or 7–16 mm) have?
- Can the company send photos of its own trucks?
