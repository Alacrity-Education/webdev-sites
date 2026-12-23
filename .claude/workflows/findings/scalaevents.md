# scalaevents

Redesign prototype for Scala Events (event organiser), read on 23 December 2026. Official site: https://scalaevents.ro/
Romanian only, four pages. Plain CSS and a few own blocks; the page skeleton was borrowed from `site/tumaco`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | Acasă `/` |
| Servicii (list at the left with 8 pages) | Dropdown "Servicii", one page `/servicii` with 8 sections and the same list at the left |
| Organizare evenimente | `/servicii#organizare-evenimente` |
| Candy bar | `/servicii#candy-bar` |
| Decorațiuni | `/servicii#decoratiuni` |
| Sunet, lumini & video | `/servicii#sunet-lumini-video` |
| Foto video | `/servicii#foto-video` |
| Entertainment | `/servicii#entertainment` |
| Food & drinks | `/servicii#food-and-drinks` |
| Pază | `/servicii#paza` |
| Galerie | `/galerie`, the same 20 photos in the same order |
| Contact | `/contact`; the form is a link to the official page |
| Facebook (top right) | Contact page and footer |

Each service text is about 80 words, so one page is easier to read than eight.

## Open placeholders

- Postal address and opening hours (the site publishes neither).
- Large photos for sound and lights, photo and video, entertainment, security. The published ones are 182 x 81 px and are shown at that size.
- Not on the site, so left out: prices, packages, capacities, legal data, team, customer reviews.

## Decisions

- Texts are the company's own, with diacritics and small slips corrected.
- Grădina Floreasca is named only as a venue the company works with. No photo is captioned with a place or a client, because the site has no captions.
- Photographers' marks stay visible in the photos.
- Colours: black from the wordmark, yellow from the lemons in the company's own first photo. Font: Outfit, near the geometric lettering of the site.
- The logo is redrawn as shapes from the 250 px picture (`src/components/Logo.tsx`).
- Changed copies in git: `public/foto/` (two photos over 1 MB, made smaller) and `public/scala-events-og.png`. All other photos are linked.

## For the next site

- A simple geometric wordmark is quicker and cleaner to redraw by hand from an enlarged copy than to trace with `potrace`.
- A photo that must be as tall as the text beside it: `position: absolute` inside the grid container, or its own height stretches the row.
