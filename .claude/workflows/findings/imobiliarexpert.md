# imobiliarexpert (Imobiliar Expert Grup, București)

Built on 23 December 2026 for https://imobiliarexpert.ro/ (Romanian only). 28 pages.

## Original menu and where each item went

| Original group | Items | Here |
| --- | --- | --- |
| Main bar | Acasă | logo, footer |
| Main bar | Vânzări, Închirieri | dropdowns with the six kinds of property from the front page and footer |
| Main bar | Exclusivități, Hoteluri | same names |
| Top bar | Oferte salvate | star in the bar, `/oferte-salvate` (kept in the browser) |
| Top bar | Despre noi, Contact | same names, main bar |
| Top bar | Adaugă | `/evaluare-gratuita#adauga`, linked from the front page, contact page and footer |
| Top bar | Evaluare gratuită | the highlighted button, `/evaluare-gratuita` |
| Top bar | Engleză (automatic translation) | left out |
| Front page | search | same fields; opens the matching list with its filters set |
| Front page | six kinds of property, flats by rooms | "Ce căutați?" |
| Footer | Politica de prelucrare a datelor | external link in the footer |

The three forms (valuation, offer or request, contact) stay on the agency's website and are linked.

## Open placeholders

- Working days and hours.
- The agency's commission.
- A portrait of one agent.

## Questions for the company

- Which photos should the land in Pipera have?
- Which working hours apply?
- Which commission do buyers, sellers and tenants pay?
- Which offers are still available, and at what price?
- Until when is the urban planning certificate of the land in Pipera valid?
- For which offers is VAT added to the price?
- Should every offer get its own page here, as the seven exclusive ones have?

## Choices

- `content/listings/oferte.json` holds 1,336 offers as they stood on 23 December 2026: title, zone, price, rooms, area, photo name. Short keys are explained in `src/types.ts`. Titles are the agency's; only spaces and cedilla letters were changed.
- Every price stands with "la 23 decembrie 2026" and a request to phone. The lists ask visitors to check VAT for each offer. Offers without a clear total price say "Preț la cerere".
- The seven exclusive offers have their own page. The others open on the agency's website, where the photos, the agent and the message form are.
- Photos are linked. Offers whose picture is a map, a satellite or street view image, a plan or a document get the tower and, on their own page, "Fotografii: la agent". `public/logo.svg` is redrawn from the logo. The tower on the first screen is the logo's tower with two photos from offers in its stripes; without photos the stripes are yellow.
- Code base: `site/ambientintermed`, with other blocks, colours and first screen.

## For the next site

- `ListingsView.tsx`, `filters.ts`, `Search.tsx`: long lists with filters kept in the address, 24 cards at a time, no server. 400 offers make a page of about 230 KB before compression.
- `saved.ts`: saved offers in `localStorage`, shared by every card, the bar and the saved page.
- `Tower.tsx`: photos cut to the shape of a logo. They are CSS backgrounds under a `clipPath`; an SVG `<image>` shows a huge broken-picture icon when the photo is missing.
- A flex item with `min-width: 44px` can shrink below its text and overlap its neighbour while the page itself does not overflow: give it `flex: none`.
