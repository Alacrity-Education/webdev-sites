# patrol (Patrol Exim SRL, Șoimuș)

Sources, read on 23 December 2026: http://patrol.ro/ (four pages, dated June 2010) and https://autodeva.ro/,
the site of the car market, linked from the market page of patrol.ro. Romanian only.

## Original menu (flat, no groups) and where it went

| Original | Here |
| --- | --- |
| patrol.ro: Acasă | `/` |
| Produse | `/produse` |
| Târg auto | `/targ-auto` |
| Contact | `/contact` |
| autodeva.ro: Turul expoziției | `/targ-auto` (hours, prices, selling, services) |
| Spații comerciale | `/targ-auto#spatii` |
| Contact și sugestii | `/contact` |
| Regulament | placeholder on `/targ-auto` |
| Linkuri | not brought over; autodeva.ro itself is linked from `/targ-auto` |

## Choices

- Code skeleton from `site/agrimex`. Own blocks: `Market`, `Groups`, `Gallery`, `Sign`, `Table`.
- Logo: the three upright bars and the name, redrawn flat. The row of bars above the footer comes from the same banner.
- First screen: a drawing of the market from above; the lines between places repeat the bars. Overpass follows road-sign lettering.
- Market hours, prices and the reservation phone come from autodeva.ro, always with a request to phone first.
  The company's own phones, address and registration data come from patrol.ro.
- The 13 published product lines are sorted into four groups of ours; one line is split in two. The list carries its year, 2010.
- Two photos from patrol.ro are cropped copies at twice their size. Three from autodeva.ro are linked.

## For the next site

- Overpass sits high on its line: buttons need about 0.2em more padding on top.
- Small old GIF photos: `magick -selective-blur 0x1.2+12% -filter Lanczos -resize 200%` removes the dither pattern.

## Questions for the company

- Are the market hours (Sunday, 04:00–13:30) and the prices current? On which Sundays of 2027 is there no market?
- Which phone number should visitors use for the shop, and which for renting a space?
- Shop opening hours, current products, brands and prices, how to order?
- Is the company still the only distributor of Vesta Investment București in the county?
- The rules of the market, the free commercial spaces and the rents?
- The exact place on the map; larger photos of the market, the halls and the shop?
