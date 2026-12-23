# mobiromantik

Redesign prototype for S.C. Mobi Romantik S.R.L., solid wood furniture, Seleuș, Mureș. Source: https://mobiromantik.ro/, read 23 December 2026.

## Original menu and where each item went

The original is one flat bar in English with five items, no groups and no second language. The site keeps it: same order, same labels, no dropdowns.

| Original | Here |
| --- | --- |
| Projects (also the original home page), 62 galleries | `/projects`, with a page for 59 of them; the other three are links to the official galleries |
| Contemporary products, 4 products | `/contemporary-products` and one page each |
| Classic solid & restoration works, 27 galleries | `/classic-restoration` and one page each |
| Contact | `/contact`; the request form is a link to the official contact page |
| About | `/about` |
| Facebook icon in the footer | Contact page and footer |

## Open placeholders

- Opening hours (contact page). Prices, lead times and delivery area: the pages ask visitors to call or write.

## Choices

- Generic gallery titles are translated and keep the Romanian title under them. Names of places stay as published. Titles are shown as titles only: no claim about a client, a branch or a showroom is built on them.
- The groups in the filters are ours, chosen from titles and photos.
- Each gallery page shows a selection of photos with our own descriptions and links to the full gallery. Left out: photos in which people can be recognised, photos without any of the work, near duplicates, and the logo used as a photo.
- Three galleries (Apartament Cotroceni, Bocca Lupo, Restaurant Divan Floreasca) are only linked, because their photos carry another name. Question: may they be shown?
- Question: in which year was the company founded? The About page gives no period.
- Covers are resized copies (400 and 720 px); one photo (Divan Express) is a crop without the people in it; all other photos are linked. The originals are about 1000 px wide at most, so no photo is stretched across the screen.
- The logo is traced from the 200 px monogram and the 400 px wordmark.

## For the next site

- With many galleries, one JSON file per gallery with its photos inside is simpler than one media file per photo.
- Rows of uncropped photos: give each item `flex: var(--r) 1 calc(var(--r) * 16rem)`, where `--r` is width / height, and end the list with an empty item that grows.
- The phone button beside a five-item menu is tight between 1280 and 1400 px: use a smaller logo there and `flex: none` on the icon.
- Look at contact sheets of every gallery before linking: covers and file order do not show watermarks, people or repeated photos.
