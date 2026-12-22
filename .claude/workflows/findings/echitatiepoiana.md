# echitatiepoiana

Source: https://www.centrudeechitatie.ro/, read on 22 December 2026. Romanian only. No `robots.txt` (404), no terms page;
the footer has only a copyright line.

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

## Open placeholders

- Price, length and capacity of carriage and sleigh rides.
- Accommodation rates (the centre gives them by phone).
- Rooms and capacity of Vila Bursucul, Vila Vulpea and Vila Căprioara: their own pages have only photos. The general Cazare page
  describes 4 ground-floor and 4 upper-floor apartments without names; that is quoted on `/cazare`.
- Restaurant menu and prices. Hours, price and registration for the Christmas programme.
- The year the riding centre was founded. Directions by bus. The date from which the price list applies.

## Where official pages differ

- Check-in and check-out: 15:30 and 11:00 on Pensiune (used), 14:00 and 12:00 on the cabin pages (mentioned).
- Pets: accepted for 75 lei a night on Pensiune (used), not allowed on most cabin pages (mentioned).
- Restaurant: general hours on Contact, but open by events and reservations on Pensiune (used).
- Horses: 7 horses and 2 ponies "at present" (used), about 30 "family members" in the same text (mentioned).
- The poster says "Detalii și rezervări în privat" and gives no phone; the site sends visitors to the reception for details only.
- The poster gives no year; 2026 comes from the date of the image file.

## For the next site

- Overpass answers 406 to curl's default name; a generic client name of our own works. Ask for few things at a time.
- A home hero with a flat colour panel beside the photo keeps 1024 px originals sharp on wide screens.
