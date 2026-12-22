# pizzadragus

Pizza Drăguș (S.C. Avem Pizzerie S.R.L.), official site https://www.pizza-dragus.ro/, read on 22 December 2026.
robots.txt allows all robots except `/wp-admin/`. No terms page, no notice against reuse.

## The original menu and where each item went

Flat, nine items, in Romanian, English and German. The remake keeps the order, the labels and the three languages.

| Original | Here |
| --- | --- |
| Acasă | the logo, `/`, `/en`, `/de` |
| Nou! | `/nou`, `/en/new`, `/de/neu` |
| Pizza | `/pizza`, `/en/pizza`, `/de/pizza` |
| Paste | `/paste`, `/en/pasta`, `/de/pasta` |
| Salate | `/salate`, `/en/salads`, `/de/salate` |
| Desert | `/desert`, `/en/sweets`, `/de/nachtisch` |
| Suc/cafea and Băuturi | one page with sections: `/bauturi`, `/en/drinks`, `/de/getranke` |
| Contact | `/contact`, `/en/contact-us`, `/de/kontakt`, with the delivery zones in `#livrare` |
| `/meniu/` (the QR menu, outside the main menu) | `/meniu`, `/en/menu`, `/de/speisekarte` |
| Despre noi (footer) | `/despre-noi`, `/en/about-us`, `/de/uber-uns` |
| Confidențialitate, Cookie-uri, A.N.P.C. (footer) | external links in the footer and on the about page |
| Contact form | external link on the contact page; not copied |
| Social networks | Facebook, Instagram and Twitter in the footer. Google+ and the EU online dispute platform (S.O.L.) are left out: both services have ended |
| Partners | Aventura Parc Drăguș and Neo Tour on the about page. Incoming Romania is left out: its address could not be opened on 22 December 2026 |

## Facts and choices

- All dishes and drinks are in `content/globals/menu.json`. Sizes, prices and allergen numbers were compared by script with the seven category pages and with `/meniu/`: 110 rows, no difference.
- Date of the prices: the sitemap gives 20 July 2026 for the menu pages. The pages say this and the date they were read.
- Spelling only: diacritics, Penne Arrabbiata, Prosciutto, chorizo, nutella, Cappy, Café Latte, Weihenstephan. English ingredients follow the official English text, completed from the Romanian where it is shorter. German ingredients are translated from Romanian, and the pages say so.
- Cider: `/meniu/` lists pear and blueberry, the drinks page also apple and blackberry. The row names the first two and asks to phone for the others.
- The delivery zones carry the date they were read and the advice to confirm by phone, like the prices.
- The nutrition sheet (PDF) is dated 31 March 2023. It is linked with that date; prices and allergens come only from the menu pages.
- The home page of the official site lists Pizza Drăguș without bacon; the menu pages list it with bacon, and that is used here.
- The Wednesday special pizza is on `/nou`, with the advice to call first.
- Phone 0725 999 499; on the English and German pages with +40.

## Open placeholders

- Holiday opening hours, payment methods, delivery time (dashed box on the contact page).
- A large photograph of a pizza, the oven or the premises. The first screen is a drawing with the toppings of Pizza Drăguș; the only photo is the Wild Burger, linked from the official site.

## For the next site

- Logo: traced with `potrace` from the white logo of the QR menu, one mask for each colour. Fill holes only inside the part that needs it, or the counters of the letters close.
- A price list reads well on a phone as rows: name, dots, price; ingredients; weight and allergens. Allergen numbers with their short name beside them save the trip to the list at the end.
- A call bar fixed at the bottom below 1200 px keeps the number in reach without opening the menu.
- Three languages: one table of addresses (`src/lib/i18n.ts`), one root layout for each language, texts in `content/globals/text-<lang>.json`.
- `crawl.mjs` does not know the German notice ("Inoffizielle Website") and reports each German page. That is expected.
- German "Schließen" does not fit the menu button at 320 px; "Zu" does.
