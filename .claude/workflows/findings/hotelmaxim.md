# hotelmaxim

Redesign proposal for Hotel Maxim, Arad, https://hotelmaxim.ro/. Romanian and English, as on the original. Six pages in each language.
This site is the model for guest houses: see "What a sister must replace".

## What was read, 22 December 2026

There is no `robots.txt` file and no terms page; the footer has a plain copyright line.
Read in both languages: home, Locații și servicii, Facilități și tarife, Rezervare online, Carte de oaspeți. Also the two policy documents (PDF).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| acasă (icon) | logo, `/` |
| limba (icon with a list of two) | language link in the menu; leads to the same page |
| contact (icon with a pop-up) | `/contact`, and the footer of every page |
| locații și servicii | `/locatie-si-servicii`: `#servicii`, `#restaurant`, `#evenimente`, `#harta` |
| facilități și tarife | `/facilitati-si-tarife`: `#camere`, `#tarife`, `#facilitati`, `#fotografii` |
| rezervare online | `/rezervare-online`, the one highlighted button; it leads to the hotel's own form, phones and e-mail |
| carte de oaspeți | `/carte-de-oaspeti`: four dated messages without names, and a link to the hotel's own guestbook |
| Politica cookie-uri, Politica de prelucrare a datelor (footer) | footer, links to the hotel's documents |

The original menu has no groups, so this one is flat too.

## Open placeholders (dashed boxes on the pages)

1. Restaurant opening hours, menu and prices.
2. Check-in and check-out times, whether breakfast is included in the rate, payment, cancellation terms.
3. The company that runs the hotel. The data processing policy (updated 23 May 2019) names S.C. CARGO MS S.R.L. as data controller; the contact page shows this and asks the hotel to confirm it.

## Choices to know

- Rates have no date and no unit on the official page. They are shown with the day we read them and a request to phone first, never "per night".
- Parking: the Romanian page says "privată", the English one "free". Both languages here say private.
- Room types: the home page of the hotel lists single, twin and double; the rate list adds double with extra bed, and triple. Each page here follows its own source.
- The hotel's page describes the two restaurant areas as smoking and non-smoking. The text has no date, so the pages here say only "two separate areas".
- The restaurant's name is written "Highline" in the text and "high line" in its logo. Here: High Line.
- The three stars appear only inside the hotel's logo, which was traced from its own file. No text here mentions a category.
- The routes are read from the hotel's own map, which has no date.
- `img-5.jpg` is not used: a board in it shows older prices.

## What a sister must replace

Take the model over like this. A plain checkout would leave the template's own files in place:

    git rm -r -q src content public docs components.json tailwind.config.mjs
    git checkout origin/site/hotelmaxim -- src content public next.config.js postcss.config.js

`src/` holds no fact about the hotel, so most of the work is in `content/` and `public/`.

1. `content/globals/site.json`: name, languages, official website (address and label), `checked` (the day you read it), logo size, address lines, map link, phones and their labels, which phone the header shows (`headerPhone`, counted from 0), e-mail, links of the 404 page.
2. `content/globals/offer.json`: rates (rows, currency, note, source link) and the two lists, services and facilities. Every page takes the rates from here, so they cannot differ. No published rates: remove the `rates` blocks from the pages, and links to `#tarife`.
3. `content/globals/header.json`: the sister's **own** menu, with `children` where its menu has groups, and the button. With more than five items raise the breakpoint: 1100 px in both `@media` rules of `src/Header/site-menu.css` and twice in `globals.css`.
4. `content/globals/footer.json`: the policy links. Keep the notice.
5. `content/pages/*.json`: every text, description, address (`slug`), source link and photo. In particular: year built, 32 rooms, 90 seats, the restaurant's name, the Nădlac – București route, the four routes to the hotel, the words "hotel" and "Hotel Maxim".
6. `content/pages/booking.json`: the booking link and what the sister's own form asks for. No form there: remove the box and keep phone and e-mail.
7. `content/pages/guestbook.json`: belongs to this hotel only. Delete it, with its menu item, unless the sister publishes such messages on its own website.
8. `content/pages/location.json`: the `directions` block needs a map published by the sister. Without one, use a `split` block and the map link.
9. The `gap` blocks in `location`, `booking` and `contact` (this one names a company and its registration numbers): write what is missing at the sister, and nothing that it does publish.
10. `content/media/*.json`: every photo (address, both descriptions, `width`, `height`). `trim: 12` hides a frame drawn on this hotel's photos: remove it for photos without one.
11. `public/logo.svg` and `public/logo-light.svg` (for the dark footer), `public/favicon.svg`, `public/og.jpg` (1200 × 630).
12. `public/mark.svg`: the bullet in lists is the red accent of this hotel's logo. Draw one from the sister's logo.
13. Colours: the `:root` block at the top of `src/app/globals.css`, `themeColor` in `src/app/Shell.tsx` if the header is not white, and the font there.
14. English: only if the sister's website has it. If not, set `"languages": ["ro"]`, delete `src/app/(en)`, remove the English link from `notFound`; the texts then need only `"ro"`. This was tested.
15. This file: write the sister's own, and delete `hotelmaxim.md` from its branch.

Then search `content/`, `public/`, `src/` and `out/` for: Maxim, Arad, Radnei, Nădlac, Podgoria, High Line, 0257, 0722, CARGO, 6857173, hotelmaxim.

Nothing here explains national rules, so there is no text to keep.

## How the content works

- Each text is `{"ro": "...", "en": "..."}`. `src/data/site.ts` picks the language, so components get plain text.
- `page:rates#tarife` becomes the address of the page with that `id`, in the right language. A wrong id, or a missing translation, stops the build.
- `{checked}` becomes the date in `site.json`.
- Texts accept `[label](address)`. Links to other websites get an arrow by themselves.
- Blocks (`src/blocks/`): `hero`, `split` (text and photo, with `list`, `phones`, `source`, `flip`), `rates`, `gallery`, `directions`, `booking`, `quotes`, `contact`, `gap`. `tone: "tint"` gives the grey background; alternate it. Give a `gap` the tone of the block above it.
- Words of the interface are in `src/i18n.ts`. Do not put the name or the kind of place there.

## For the next site

- Photos of 660 px do not fill a wide screen. Half of the first screen is a flat colour, and the photo takes the other part.
- Buttons with long labels must be allowed to wrap: `nowrap` made the page too wide at 320 px.
