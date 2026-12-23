# avbleather (avbleather.ro)

Italian only, like the original. 4 pages. All facts come from the home page, https://avbleather.ro/, read on 23 December 2026.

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
- What are the team size and the daily capacity now?
- Which clients may be named now?
- Which types of bag and materials do you work with? What are the minimum order and the lead time?
- What are the opening hours, and which e-mail address should visitors use?
- Is Str. Principală 957, Daia Română the address for visitors and deliveries?
- Would a Romanian or English version be useful?

## Placeholders on the pages

- `/azienda`: present team and clients, photos of the company.
- `/produzione`: types of bag, materials, minimum order, lead times, photos of the workshop.
- `/contatti`: opening hours.
- The name in the header is set in type until the logo arrives.

## Choices

- Team, clients, machines, capacity and aims carry the year 2017 in their headings. Client names are plain text.
- The company says "borse di lusso" and "borse di grande prestigio"; the pages use the same words and name no material.
- Colours (black, cool grey, leather brown) are ours. The bag and its pieces are our own drawing, captioned as an illustration, and copy no brand's model.
- The map link is a search for the address.

## For the next site

- Without photos, one object drawn once as separate parts (`src/drawings/index.tsx`) gives the first screen, the inner pages, the favicon and the share image.
- `src/blocks/Topics.tsx` (heading left, text right, short names set large) suits a company with only a few sentences of text. `align-items: baseline` lines the heading up with small or large text.
- `src/blocks/Request.tsx` opens an e-mail with the fields to fill in; phone and e-mail come from `content/globals/company.json`.
