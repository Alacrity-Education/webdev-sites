# gamatravelevents

Redesign prototype for Gama Travel & Events (travel agency, congress organiser, gift baskets), read on
23 December 2026. Official site: https://www.gamatravelevents.ro/
Romanian only, eight pages, at the same addresses as on the company's site. Plain CSS and a few own blocks;
the page skeleton was borrowed from `site/scalaevents`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (logo and three pictures: Turism, Professional Congress Organiser, Cadouri) | `/`, the same three entries as the first screen |
| Turism | Dropdown "Turism", `/turism` |
| Turism, five tabs (Incoming, Outgoing, Turism de afaceri, Incentive, Turism de lux) | Sections of `/turism`, each in the dropdown |
| Am fost / am văzut / recomandăm | `/turism/recomandam` |
| Ofertele noastre | `/turism#ofertele-noastre`: personal offers on request |
| P.C.O. | Dropdown "Congrese și evenimente", `/p-c-o` |
| Portofoliu | `/p-c-o/portofoliu`, events 2007-2014 by year, and the social campaigns |
| Cadouri | Dropdown "Cadouri", `/cadouri` |
| Oferta de cadouri | `/oferta-de-cadouri`, the Christmas 2015 offer |
| Contact | `/contact` |
| Politica de confidențialitate (PDF) | Link in the footer and on the contact page |

## Open placeholders

- Opening hours.
- The insurance policy now in force.

## Questions for the owner

- Which mobile number applies now? The site here uses the one on the company's contact page.
- What is in the present gift offer, with which prices and delivery terms?
- Which events since 2014 should the portfolio show?
- Which hotels on the two lists are still recommended?
- Are there larger originals of the photos?

## Decisions

- The 2015 baskets are shown with their contents and without prices, with a request to phone for the present offer.
- The list for Romania is dated 2019, the one for other countries 2015; each date stands in the heading. The lists here are
  slightly shorter: ask the owner to go through them.
- One mark for photos: the hand-brushed frame of the logo. Some pictures are published with it; the others get the same
  shape in CSS (`public/rama-forma.svg` as mask, `public/rama-contur.svg` as line, `Framed` in `src/components/Picture.tsx`).
- Colours from the logo: navy, orange, pale green. Orange is never text on white.
- Changed copies in git: `public/foto/cos-*.webp` (basket photos cut out of the 2015 brochure), `public/foto/turism-*.webp`
  (cropped), the redrawn logo, the icon and the share picture. All other photos are linked.

## For the next site

- Overlock has no ă, ș or ț in its Google files: the browser takes them from another font, which is easy to miss. Enlarge a heading.
- A photo on a flat background can be cut free from text and drawings printed around it: fill the background from the
  border, keep only the largest connected shape. Check white objects on white by hand.
- A brush frame drawn in a published picture can be traced with `potrace` and reused as a CSS mask for other photos.
