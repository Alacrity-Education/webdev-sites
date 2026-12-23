# daceli

Prototype for Daceli SRL, Brașov: irrigation equipment, tractors and farm machinery.

## Sources (read 23 December 2026)

- `https://daceli.ro/`: all pages of the menu and the six product pages.
- `https://tamburdeirigat.ro/`: Daceli's pages for hose reels, booms, sprinklers, pipes and fittings.
- `http://motopompa-electropompa.ro/`: Daceli's pages for motor pumps, electric pumps, PTO pumps and generators.
- robots.txt allows reading; no terms page and no notice against reuse.

## Original menu and where it went

| Original | Here |
| --- | --- |
| home | `/` |
| produse | `/produse`, first in the "Produse" dropdown |
| Echipamente de Irigat (side menu) | `/produse/echipamente-de-irigat` |
| Utilaje pentru Cartofi si Ceapa | `/produse/cartofi-si-ceapa` |
| Tractoare | `/produse/tractoare` |
| Utilaje pentru Pregatirea Terenului | `/produse/pregatirea-terenului` |
| Utilaje pentru Iarba, Fan si Baloti | `/produse/iarba-fan-si-baloti` |
| Alte Masini Agricole | `/produse/alte-masini-agricole` |
| consultanta | `/consultanta` |
| finantare | `/finantare` |
| contact, Date Contact | `/contact`; the message form is linked, not copied |
| Reels (fixed, pivoting, hydraulic) | `/produse/tamburi-de-irigat` |
| Booms, sprinklers, pipes and fittings | `/produse/rampe-aspersoare-tevi` |
| PTO pumps, motor pumps, electric pumps | `/produse/pompe-si-motopompe` |

## Decisions

- Prices are linked, not copied, with a request to confirm by phone.
- Reel sizes are grouped by hose diameter, which keeps the tables short.
- Colours: olive and mustard from the company's pages; mustard only as lines and in the contact band. Home opens with the photo at its own size on the left. Motif: hose wound on a reel, only in the title bar of inner pages.
- The company's name is set as text. The share picture and the tab icon are ours.
- Photos are linked. Three hay-tool photos are resized copies in `public/images/`.
- "Consultanță" and "Finanțare" ask visitors to phone for the programmes open now.

## Placeholders

- Address in Brașov and opening hours (`/contact`).
- Engine and maximum power of the hydrostatic tractors (the table asks visitors to phone).
- Photos of the reversible tractors, and of pumps and motor pumps.

## Questions for the company

- Which address and opening hours should be shown?
- Which brands and models are distributed now, and which price list applies?
- Which consultancy and financing services are offered now, and for which programmes?
- Who is on the team today?
- Which hose diameters and boom widths are supplied now?
- Four photos of machines with a roller, listed with the mowers: which name should they carry?
- Are there photos of the reversible tractors, and of the pumps and motor pumps?

## For the next site

- `src/components/Photos.tsx`: photo grid with a larger view in a native `<dialog>`, keyboard included.
- `src/components/DataTable.tsx`: a table that stays a table on phones with up to three columns; with four or more, its rows become cards.
