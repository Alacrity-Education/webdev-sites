# animadok

Official website: http://animadok.ro/ (read 22 December 2026, Romanian only; robots.txt allows reading; a plain copyright line in the footer, no terms page).
Veterinary clinic and pet shop in Făgăraș.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (posts from 2011 to 2015) | `/`; the posts that still help are on `/informatii-practice`, with full dates |
| Adoptii | `/adoptii` |
| Cai | `/cai` |
| Contact (map) | `/contact`, with phones, hours and address added from the header and footer |
| Despre | `/despre`: services, shop, boarding, team |
| Footer: service list | front page, in the same order |
| Footer: Facebook, Politica cookies | footer, as external links |

The original menu is flat, so this one is too, in the same order.

## Open placeholders

- Animals for adoption now, and the conditions.
- Horses: visits at the stable or at the clinic, area covered, prices.
- Emergencies outside opening hours; hours on legal holidays.
- Boarding: animals accepted, places, vaccines required, price per day.
- Full names of the vets; photos of the clinic, the shop and the boarding rooms.

## Choices to check

- Phones and hours come from the header of the official pages, which carries no date. Every page asks visitors to phone first, and there is no "open now".
- Street number 59 is from the official footer. The map embedded in the official contact page shows 49; `/contact` says both, and the map link is a search by name.
- X-rays come from the post of 29 December 2015 only, so they are shown with that date. The comparison with other practices in that post was left out.
- From the 2012 post on anaesthesia, the advantage worded as "without risks" was left out.
- Left out as expired: the 2013 job notice, the 2013 offer of space for a groomer, the 2011 appeal for two shelter dogs. The official category page is linked.
- The tick article (2011) is a short version of the clinic's own text, with its date.
- "Modified" dates of the official pages (22 August 2012) come from the public WordPress data.

## For the next site

- The first screen has no photo but a drawing made for this site (`public/caine-si-pisica.svg`): a dog and a cat hold the board with the opening hours, as in the official header. The edge of the board is at 232 of 270 units; the negative margin in `.board-text` follows from it.
- The logo was traced from the teal pixels of the header picture (enlarge 16 times, blur, threshold, `potrace`); the cross and the line are plain rectangles.
- An underline under the current menu item pushes the label up; `border-block` instead of `border-bottom` in `site-menu.css` keeps it level with the phone button.
- `joined()` in `src/components/Md.tsx` also keeps full dates on one line.
- Five short menu items and a phone button fit in one bar from 960 px.
