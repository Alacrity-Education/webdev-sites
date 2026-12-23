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
- Job openings.
- Technical data of the QUBE PA360 amplifier: the published sheet is that of the BRH speaker.
- Not published, so left out: legal data, team, founding year, service area.

## Decisions

- The equipment list has no date and the newest event is from 5 February 2012. Every equipment page and the home page ask visitors to phone first.
- The printed address has no city. "Iași" comes from the map on the company's contact page.
- "Închiriere" does not appear on the company's pages, so the site uses it only in the placeholder.
- Product data is a selection translated from the published sheets; names, quantities and types are as published. Two sheets belong to a close model (FBT HI MAXX 4A, Tascam CD-MD1): the cards say so.
- Subgroups on the Sunet and Lumini pages are ours, made from the published product types.
- One gallery photo stood under the wrong event and one appears twice: each is shown once. Posters are left out.
- The video of "Rich Colours Event" (2009) is no longer public, so it is not linked.
- Photos are all linked from the official site; none is over 1 MB. The largest is 1000 px wide, so the home photo is never wider than 1216 px.
- Colours: red and dark grey of the site; the logo is redrawn as SVG (rings by hand, letters with `potrace`). Font: Titillium Web, near the letters of the logo.
- Code started from the `ecofresh` branch; the photo viewer comes from `scalaevents`.
