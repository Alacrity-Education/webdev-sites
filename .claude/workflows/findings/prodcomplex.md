# prodcomplex (Prodcomplex SA, Târgu Mureș)

Built on 23 December 2026 for https://prodcomplex.ro/ (Romanian only, four pages).

## Original menu and where each item went

The menu is flat, without dropdowns, and stays flat here with the same order.

| Original item | Here |
| --- | --- |
| Home | `/`, "Acasă"; the "Despre noi" text stands with the spaces to let, the motto in the footer |
| Spatii de inchiriat | `/spatii-de-inchiriat` |
| Agrement | `/agrement`, one section per hall, in the company's order |
| Contact | `/contact`, the highlighted button |

## Questions for the company

- Spaces to let: which are free now, with area, floor, facilities, rent and photos? Are all at Str. Gheorghe Doja nr. 177?
- Sports halls and playground: opening hours, tariffs, booking rules, equipment for hire?
- Playground: photos, and for what ages?
- Fitness hall: photos and equipment? Is the hall with mirrors the fitness hall?
- Are table tennis and basketball on offer? They can be seen in the photos.
- Office hours?

## Choices

- Three direct numbers, for the sports complex, the playground and the spaces to let, are the main thing on every first screen. General number in the header.
- The sports halls carry the number the company gives for the "Complex Sportiv".
- Photos are linked at 800 px, their full size, so the first photo fills a little over half of a wide screen and not all of it. Their year comes from the file names (November 2013, April 2014).
- 17 of the 24 gallery photos are shown; the others are near repeats.
- Fitness, playground and the three kinds of space have no photo. They have drawings made of the logo's two bands (`src/components/Drawing.tsx`).
- `src/components/Logo.tsx` and `public/favicon.svg`: the mark redrawn as two flat bands. `public/og.jpg` is our own composition with one of the photos.
- The map link opens the place that the company's own map shows.

## For the next site

- Code base: `ramsbusinesspark`, with the header, footer and blocks rewritten.
- `.lines` (`src/components/Lines.tsx`): "whom to call" rows, useful where a company gives a separate number for each service. A container query stacks name and number in narrow columns.
- Menu breakpoint 1024 px for four short items.
