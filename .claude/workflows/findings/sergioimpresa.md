# sergioimpresa

Redesign proposal for SERGIO IMPRESA SRL: hire of construction machines and tools.
Source: https://sergioimpresa.ro/, read on 23 December 2026. Romanian only, 17 pages.

## Original menu and where each item went

The original menu is flat, so this one is too.

| Original | Here |
| --- | --- |
| Acasa, a grid of 14 machines | `/`, the same 14 in the same order |
| Conditii inchiriere | `/conditii-inchiriere`, summary on the front page |
| Facebook | external link in the menu |
| Contact | `/contact`; the form is linked, not copied |
| 14 machine pages (name, one photo, "call us") | `/utilaje`, one card each with its own `#anchor`. New menu item |
| Side column "Branduri" on the machine pages | filter by brand on `/utilaje` |
| Search box | left out: all machines are on one page |

## To be supplied by the firm

- address (none on the site, so it is a placeholder in the footer and on `/contact`), opening hours
- hire prices, amount of the deposit, shortest period, delivery
- models and technical data, current availability
- photos of its own machines or yard

## Choices

- The machine list, the conditions and the contact page date from May 2016. Every page that shows them says so and asks for a phone call.
- The four groups on `/utilaje` are ours; the page says so. Model codes visible in the photos are not repeated as facts.
- "Mică mecanizare" keeps the firm's name; its photo shows a pump, and the card says that.
- Photos are linked in the two published sizes, 300 and 700 px. Nothing is copied.
- The logo was traced from the 600 px picture; its rammer was redrawn by hand, because the trace was uneven at 500 px.
- "Preț pe e-mail" opens a message with the machine already named.

## For the next site

- A firm without its own photos: the pictogram of its logo, redrawn large, can carry the first screen.
- With a grid of links to `/page#item`, use plain `<a>`: after Next's client navigation `:target` does not match.
- 14 cards leave gaps in 3 and 4 columns. One "who to call" cell, two columns wide on large screens, fills both.
- Outfit almost closes the space before "î" ("Condiții închiriere") and between groups of digits: set `word-spacing` on `body`, and on `button`, which does not inherit it.
