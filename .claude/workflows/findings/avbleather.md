# avbleather (avbleather.ro)

Italian only, like the original. 4 pages. All facts come from the home page, https://avbleather.ro/.

## Original content and where each item went

The original is a single page without a menu.

| Original | Here |
| --- | --- |
| Company profile | `/` and `/azienda` |
| Team | `/azienda#team` |
| Clients | `/` and `/azienda#clienti` |
| Aims | `/azienda#obiettivi` |
| Machine makes | `/` and `/produzione#macchinari` |
| Daily capacity, planned extension | `/` and `/produzione#capacita` |
| Phone, address, e-mail | `/contatti`, the footer of every page; the phone is also in the header |

## Questions for the company

- Can you send the logo and photos of the workshop and of your bags?
- What are the team size and the daily capacity?
- Which clients may be named?
- Which types of bag and materials do you work with? What are the minimum order and the lead time?
- What are the opening hours, and which e-mail address should visitors use?
- Is Str. Principală 957, Daia Română the address for visitors and deliveries?
- Would a Romanian or English version be useful?

## Placeholders on the pages

- `/azienda`: team and clients, photos of the company.
- `/produzione`: types of bag, materials, minimum order, lead times, photos of the workshop.
- `/contatti`: opening hours.
- The name in the header is set in type until the logo arrives.

## Choices

- Team, machines, capacity and aims carry their year. The clients are named in the company's own words, "clienti come Prada, Burberry e Furla", as plain text.
- The first screen shows one large bag on the left half of the screen and the text on the right.
- The company says "borse di lusso" and "borse di grande prestigio"; the pages use the same words and name no material.
- Colours (black, cool grey, leather brown) are ours. The bag and its pieces are our own drawing, captioned as an illustration, and copy no brand's model.
- The map link is a search for the address.

## For the next site

- Without photos, one object drawn once as separate parts (`src/drawings/index.tsx`) gives the first screen, the inner pages, the favicon and the share image. The share image is the first screen itself, photographed at 1200 by 630 without the header.
- `src/blocks/Topics.tsx` (heading left, text right, short names set large) suits short texts. `align-items: baseline` lines the heading up with small or large text.
- `src/blocks/Request.tsx` opens an e-mail with the fields to fill in; phone and e-mail come from `content/globals/company.json`.
