# tricorpevents

Redesign prototype for Tricorp Events, sound, lighting, stage, video and power equipment for events, Iași. Official site: https://tricorp-events.ro/ (Romanian only, read on 23 December 2026). No robots.txt, no terms page; the footer has only the usual copyright line.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Echipamente | dropdown: `/echipamente` (whole list, 46 products) and the five categories |
| Red circles on the home page: Sunet, Lumini, Scenotehnică, Video / Multimedia, Electrice | same circles on the home page and in the dropdown: `/echipamente/sunet`, `/lumini`, `/scenotehnica`, `/multimedia`, `/electrice` |
| Product windows | product cards with quantity and main data; link to the category page on the official site for the full sheets |
| Galerie | `/galerie`, same photos and order |
| Cariere | `/cariere`; the CV form is a link to the official page |
| Contact | `/contact`; the form is a link to the official page |
| Vezi toate noutățile (home page) | `/noutati`, one page for each of the 22 events |
| Hartă site | the footer repeats all pages |

Left out: newsletter field, search box, Facebook and Twitter icons (they lead to the home pages of those networks).

## Open placeholders

- Prices, rental conditions, transport, installation, opening hours.
- Requirements and conditions of the technician post, which `/cariere` names with a request to phone.
- Technical data of the QUBE PA360 amplifier. Question: can the company send its sheet?
- Legal data, team, founding year, service area.

## Decisions

- The equipment pages say "Listă publicată în jurul anului 2012" above the quantities and ask visitors to phone first. Question: what does the company have today?
- "Iași" in the address comes from the map on the company's contact page.
- Question: does the company rent out equipment without its technicians? "Închiriere" stands only in the placeholder.
- Product data is a selection translated from the published sheets; names, quantities and types are as published. Question: which exact models are the FBT HI MAXX 4A and the Tascam CD-MD1?
- Subgroups on the Sunet and Lumini pages are ours, made from the published product types.
- Each photo is shown once. Posters are left out, and so are the photos with recognisable guests; performers and the company's technicians stay.
- Question: is there a public address for the film of "Rich Colours Event" (2009)?
- Photos are linked from the official site; none is over 1 MB. Cropped copies in `public/images/`: the share picture (default for every page without a large photo), a desk and two screens. The largest is 1000 px wide, so the home photo is never wider than 1216 px.
- Colours: red and dark grey of the site; the logo is redrawn as SVG (rings by hand, letters with `potrace`). Font: Titillium Web, near the letters of the logo.
- Code started from the `ecofresh` branch; the photo viewer comes from `scalaevents`.
