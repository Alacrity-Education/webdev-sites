# echitatiepoiana

Source: https://www.centrudeechitatie.ro/, read on 22 December 2026. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` (logo and footer); horses, grounds and history on `/despre` |
| Centrul de calarie | group "Centrul de călărie": `/centrul-de-calarie`, `#ponei`, `#trasura`, `/despre` |
| Pensiune | group "Pensiune": `/pensiune`, `#restaurant`, `#facilitati` |
| Cazare (side menu) | `/cazare`, in the group "Pensiune" |
| Rezervari | `/rezervari`: phones and what to prepare; the form is a link to the official site |
| Noutati (side menu) | `/noutati`: the Christmas programme, which the official site shows as a poster on its home page |
| Obiective turistice | `/obiective-turistice` |
| Galerie foto (16 albums) | group "Galerie foto": `/galerie` with four sections; each cabin on `/cazare` links to its album |
| Contact | `/contact`, with a map |

## Content

- `content/globals/`: `preturi.json` (prices, used on two pages), `craciun.json` (events with start and end), `footer.json`
  (phones, hours, address), `header.json` (menu and footer). The pony price is repeated in `centrul-de-calarie.json`.
- `ChristmasProgramme.tsx` works out "începe", "în desfășurare", "astăzi, ultima zi" and "încheiat" per item, in Romanian time.
- Blocks are in `src/blocks/site/`. All photos are linked. `public/harta.svg` is drawn from OpenStreetMap; its labels are HTML,
  so they keep their size on phones.

## Questions for the centre

- Price, length and capacity of carriage and sleigh rides?
- Accommodation rates (the centre gives them by phone)?
- Rooms and capacity of Vila Bursucul, Vila Vulpea and Vila Căprioara? The general description of 4 ground-floor and 4 upper-floor apartments is quoted on `/cazare`.
- Restaurant menu and prices. Hours, price and registration for the Christmas programme?
- The year the riding centre was founded. Directions by bus. The date from which the price list applies?
- Check-in and check-out: 15:30 and 11:00, or 14:00 and 12:00? The first are used, the others mentioned.
- Are pets accepted in the cabins? The Pensiune rule (75 lei a night) is used, the cabin rule mentioned.
- When is the restaurant open? By events and reservations is used.
- How many horses are there now? 7 horses and 2 ponies are used, about 30 "family members" mentioned.
- Is the Christmas programme the one of 2026? The site sends visitors to the reception for details.

## For the next site

- Overpass answers 406 to curl's default name; a generic client name of our own works. Ask for few things at a time.
- A home hero with a flat colour panel beside the photo keeps 1024 px originals sharp on wide screens.
