# pensiuneasiva

Prototype for the guest house and restaurant Pensiunea Siva (SC SIVA TRANS SRL), Horezu, Vâlcea, https://pensiuneasiva.ro/.
Romanian only, as on the original. Eight pages. Sister of `hotelmaxim`, with the single-language code of `hanuldinmeri`.

## What was read, 22 December 2026

`robots.txt` allows all robots.
Read: all ten pages of the site, the two policies, and two PDF files of the restaurant (nutrition values, food waste plan).
The rates name their periods, up to 31 March 2027.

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

## Questions for the firm (dashed boxes on the pages)

1. What are the restaurant opening hours and the prices of the menu?
2. What are the price of breakfast, the payment, deposit and cancellation terms, and the rules for children and extra beds?
3. What are the prices of the paid services?
4. Which room does a guest get at the single rate?
5. How many seats does the restaurant have in all, and how many the conference room?
6. Is the parking listed under services free or paid?
7. Can guests book through Booking.com?
8. Is Prosciutto e Funghi on the menu?

## Choices to know

- Restaurant: the two rooms of 80 and 25 seats are shown.
- Conference room: 20 seats is used; larger groups are asked to phone.
- The two large rooms are called "suite" here.
- Parking: motorcycles and bicycles at the guest house, cars in the paid town car park, as on the home page.
- Phone: 0733 032 941.
- No Booking.com link is given.
- No text here mentions a category.
- Coaches: visitors are asked to check the times with Normandia.
- `microbuz-vito.jpg` is cropped from the picture on the car hire page, without the persons in it.
- The fair at Bistrița (8 September) is named by its place.
- Pizzas come from the nutrition file.
- Events: "team-building" and festive meals come from the picture of the home page tile ("poate gazdui"), so the home page is named as a source too.
- The gallery leaves out near duplicates, the oven photo with the maker's address and the small food pictures.

## For the next site

- Rates by period: `content/globals/rates.json`. The browser marks the running period in Romanian time and says when all have ended. Tested at midnight on 24 December, 4 January and 1 April. After 31 March 2027 look for new rates.
- A photo with a white sky can stand directly on a white page: a CSS mask fades its left edge under the text, so a file of 890 px fills the first screen without being stretched.
- The logo's letters are transparent holes in the PNG. Put it on white before tracing it.
- `split` limits photos to 1.1 times their own width.
- Phone numbers, "nr. 6A" and distances in `content/pages/` are written with a no-break space (U+00A0). A search with a plain space does not find them.
