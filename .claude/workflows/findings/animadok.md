# animadok

Official website: http://animadok.ro/ (Romanian).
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

- Every page with phones and hours asks visitors to phone first, and there is no "open now". Question for the clinic: are the hours current?
- Question for the clinic: is Str. Nicolae Bălcescu nr. 59 the right address for visitors? `/contact` shows it with a request to confirm by phone; the map link searches for the clinic by name.
- X-rays are shown with the date of the announcement, 29 December 2015. Question for the clinic: are they still done?
- Three announcements with a fixed term (2011 and 2013) are not repeated; `/informatii-practice` links to all announcements.
- The tick article (2011) is a short version of the clinic's own text, with its date.
- Lists of services and products are dated August 2012, with a request to phone.

## For the next site

- The first screen has no photo but a drawing made for this site (`public/caine-si-pisica.svg`): a dog and a cat hold the board with the opening hours, as in the official header. The edge of the board is at 232 of 270 units; the negative margin in `.board-text` follows from it.
- The logo was traced from the teal pixels of the header picture (enlarge 16 times, blur, threshold, `potrace`); the cross and the line are plain rectangles.
- An underline under the current menu item pushes the label up; `border-block` instead of `border-bottom` in `site-menu.css` keeps it level with the phone button.
- `joined()` in `src/components/Md.tsx` also keeps full dates on one line.
- Five short menu items and a phone button fit in one bar from 960 px.
