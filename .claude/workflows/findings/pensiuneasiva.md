# pensiuneasiva

Redesign proposal for the guest house and restaurant Pensiunea Siva (SC SIVA TRANS SRL), Horezu, Vâlcea, https://pensiuneasiva.ro/.
Romanian only, as on the original. Eight pages. Sister of `hotelmaxim`, with the single-language code of `hanuldinmeri`.

## What was read, 22 December 2026

`robots.txt` allows all robots. There is no terms page; the footer has a plain copyright line.
Read: all ten pages of the site, the two policies, and two PDF files of the restaurant (nutrition values, food waste plan).
The rates name their periods, up to 31 March 2027, and the nutrition file is from 20 December 2026. The other pages have no date.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order. Only Rezervări moved to the end, as the one highlighted button.

| Original | Here |
| --- | --- |
| Acasa | logo, `/` |
| Restaurant & Pizzerie | `/restaurant-pizzerie`: `#pizza`, `#meniu` |
| Servicii | `/servicii`: `#cazare`, `#facilitati`, `#parcare`, `#conferinte`, `#inchirieri` |
| Tarife | `/tarife`: `#tarife`, `#camere`, `#in-camera`, `#conditii` |
| Rezervari | `/rezervari`: phone and e-mail, the only ways to book on the original |
| Galerie foto | `/galerie-foto`, 46 photos in the original groups, with a link to the full gallery |
| Turism local | `/turism-local`: `#ceramica`, `#manastiri`, `#pesteri`, `#targuri` |
| Contact | `/contact`: `#cum-ajungeti` |
| Evenimente & Seminarii (tile on the home page) | tile on the home page, `/servicii#conferinte` |
| Inchirieri Auto (tile and footer) | tile on the home page and footer, `/servicii#inchirieri` |
| Policies, Facebook, Normandia (footer) | footer and `/contact`, as external links |

## Open placeholders (dashed boxes on the pages)

1. Restaurant opening hours and the prices of the menu.
2. Price of breakfast, payment, deposit, cancellation, children and extra beds.
3. Prices of the paid services.
4. Which room a guest gets at the single rate: the list of rooms has no single room.

## Choices to know

- Restaurant: the page gives 120 seats in all and two rooms of 80 and 25. The two rooms are shown; ask the firm for the total.
- Conference room: 20 seats on its own page and on the home page, 30 on Servicii. 20 is used; larger groups are asked to phone.
- The two large rooms are "suite" on the home and rates pages and "apartamente" on Servicii and in the gallery. "Suite" is used here.
- Parking: the home page is the most exact (motorcycles and bicycles at the guest house, cars in the paid town car park). Servicii lists parking under both free and paid services: ask the firm.
- Phone: 0733 032 941 is on every page about rooms, food and contact. The two policy pages and one picture show another number, which is left out.
- The policy mentions bookings through Booking.com, but the site has no such link, so none is given.
- Three stars appear only in the logo and on the street sign. No text here mentions a category.
- Coaches: the home page names the departure towns without times, so visitors are asked to check with Normandia.
- `microbuz-vito.jpg` is cropped from the picture on the car hire page, without the persons in it.
- The fair at Bistrița (8 September) is named by its place, not by the wording of the official page.
- Pizzas come from the nutrition file; the poster also shows Prosciutto e Funghi: ask the firm whether it is on the menu.
- Events: "team-building" and festive meals stand only in the picture of the home page tile ("poate gazdui"), so the home page is named as a source too.
- The gallery leaves out near duplicates, the oven photo with the maker's address and the small food pictures.

## For the next site

- Rates by period: `content/globals/rates.json`. The browser marks the running period in Romanian time and says when all have ended. Tested at midnight on 24 December, 4 January and 1 April. After 31 March 2027 look for new rates.
- A photo with a white sky can stand directly on a white page: a CSS mask fades its left edge under the text, so a file of 890 px fills the first screen without being stretched.
- The logo's letters are transparent holes in the PNG. Put it on white before tracing it.
- `split` limits photos to 1.1 times their own width.
- Phone numbers, "nr. 6A" and distances in `content/pages/` are written with a no-break space (U+00A0). A search with a plain space does not find them.
